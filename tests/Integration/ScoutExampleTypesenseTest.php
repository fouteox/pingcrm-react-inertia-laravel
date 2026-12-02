<?php

declare(strict_types=1);

use App\Models\Account;
use App\Models\Contact;
use App\Models\Organization;
use App\Models\User;
use App\Services\SearchIndex;
use App\Support\ScoutExampleQueries;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Inertia\Testing\AssertableInertia as Assert;
use Laravel\Scout\EngineManager;
use Typesense\Client;
use Typesense\Exceptions\ObjectNotFound;

beforeEach(function () {
    if (! filter_var(env('RUN_DEMO_RESET_INTEGRATION', false), FILTER_VALIDATE_BOOL)) {
        $this->markTestSkipped('PostgreSQL and Typesense integration services are not enabled.');
    }

    expect(DB::getDriverName())->toBe('pgsql');
    config()->set([
        'cache.default' => 'array',
        'queue.default' => 'sync',
        'scout.driver' => 'typesense',
        'scout.prefix' => 'pingcrm_scout_example_',
        'scout.queue' => false,
        'scout.typesense.client-settings.num_retries' => 0,
        'search.synchronous' => true,
    ]);
    app(EngineManager::class)->forgetEngines();
    Artisan::call('migrate:fresh', ['--force' => true]);

    foreach ([new Organization, new Contact] as $model) {
        try {
            app(Client::class)->getCollections()->{$model->indexableAs()}->delete();
        } catch (ObjectNotFound) {
            // The first execution has no test collections yet.
        }
    }

    Artisan::call('search:sync-schema');

    $this->account = Account::factory()->create();
    $this->actor = User::factory()->for($this->account)->create();
    $search = app(SearchIndex::class);
    $organization = $search->mutate($this->account->id, fn () => Organization::factory()->for($this->account)->create(['name' => 'Mayert Group']));
    $this->clarissa = $search->mutate($this->account->id, fn () => Contact::factory()->for($this->account)->for($organization)->create([
        'first_name' => 'Clarissa', 'last_name' => 'Ullrich', 'email' => 'first@acme.test',
    ]));
    $this->dustin = $search->mutate($this->account->id, fn () => Contact::factory()->for($this->account)->create([
        'first_name' => 'Dustin', 'last_name' => 'Gleason', 'email' => 'second@acme.test',
    ]));

    $foreignAccount = Account::factory()->create();
    $foreignOrganization = $search->mutate($foreignAccount->id, fn () => Organization::factory()->for($foreignAccount)->create(['name' => 'Mayert Holdings']));
    $search->mutate($foreignAccount->id, fn () => Contact::factory()->for($foreignAccount)->for($foreignOrganization)->create([
        'first_name' => 'Clarissa', 'last_name' => 'Foreign', 'email' => 'first@globex.test',
    ]));
});

it('finds a contact through Typesense where the LIKE finds none', function (string $query, array $highlights) {
    $this->actingAs($this->actor)
        ->get('/scout?q='.rawurlencode($query), inertiaHeaders())
        ->assertOk()
        ->assertJsonPath('props.engine', 'typesense')
        ->assertJsonPath('props.scout.available', true)
        ->assertJsonPath('props.scout.total', 1)
        ->assertJsonPath('props.scout.searchTimeMs', fn (mixed $milliseconds): bool => is_int($milliseconds))
        ->assertJsonCount(1, 'props.scout.hits')
        ->assertJsonPath('props.scout.hits.0.id', $this->clarissa->id)
        ->assertJsonPath('props.scout.hits.0.highlights', $highlights)
        ->assertJsonPath('props.database.total', 0)
        ->assertJsonPath('props.database.hits', []);
})->with([
    'two letters swapped' => ['Calrissa', ['first_name' => [['text' => 'Clarissa', 'match' => true]]]],
    'a missing letter' => ['Clarisa', ['first_name' => [['text' => 'Clarissa', 'match' => true]]]],
    'a word of the organization' => ['mayert', ['organization_name' => [['text' => 'Mayert', 'match' => true], ['text' => ' Group', 'match' => false]]]],
    'first and last name' => ['Clarissa Ullrich', [
        'first_name' => [['text' => 'Clarissa', 'match' => true]],
        'last_name' => [['text' => 'Ullrich', 'match' => true]],
    ]],
]);

it('highlights only the typed beginning of a word, which the LIKE finds too', function () {
    $this->actingAs($this->actor)
        ->get('/scout?q=Ullr', inertiaHeaders())
        ->assertOk()
        ->assertJsonPath('props.scout.total', 1)
        ->assertJsonPath('props.scout.hits.0.highlights', [
            'last_name' => [['text' => 'Ullr', 'match' => true], ['text' => 'ich', 'match' => false]],
        ])
        ->assertJsonPath('props.database.total', 1)
        ->assertJsonPath('props.database.hits.0.id', $this->clarissa->id);
});

it('leaves a fragment from the middle of a word to the LIKE', function () {
    $this->actingAs($this->actor)
        ->get('/scout?q=acme.test')
        ->assertOk()
        ->assertInertia(fn (Assert $assert) => $assert
            ->where('scout.total', 0)
            ->where('scout.hits', [])
            ->where('database.total', 2)
            ->where('database.hits.0.id', $this->dustin->id)
            ->where('database.hits.1.id', $this->clarissa->id));
});

it('builds examples that behave on Typesense as their captions say', function () {
    $search = app(SearchIndex::class);
    $organization = $search->mutate($this->account->id, fn () => Organization::factory()->for($this->account)->create(['name' => 'Greenholt, Littel and Sauer']));
    $search->mutate($this->account->id, fn () => Contact::factory()->for($this->account)->for($organization)->create([
        'first_name' => 'Tommie', 'last_name' => 'Bernhard', 'email' => 'tommie@acme.test',
    ]));
    $search->mutate($this->account->id, fn () => Contact::factory()->for($this->account)->create([
        'first_name' => 'Ashleigh', 'last_name' => 'Luettgen', 'email' => 'ashleigh@example.net',
    ]));
    $examples = collect(app(ScoutExampleQueries::class)->for($this->account->id))->keyBy('kind');

    expect($examples->keys()->all())->toBe(['typo', 'organization', 'full-name', 'fragment'])
        ->and($examples->pluck('query')->all())->toBe(['Clairssa', 'Greenholt', 'Dustin Gleason', 'example.net']);

    foreach ($examples as $kind => $example) {
        $page = $this->actingAs($this->actor)->get('/scout?q='.rawurlencode($example['query']))->assertOk()->inertiaPage()['props'];

        if ($kind === 'fragment') {
            expect($page['scout']['total'])->toBe(0)
                ->and($page['database']['total'])->toBeGreaterThan(0);
        } else {
            expect($page['scout']['total'])->toBe(1)
                ->and($page['database']['total'])->toBe(0);
        }
    }
});

it('keeps the page and its LIKE column when Typesense cannot be reached', function () {
    $settings = config('scout.typesense.client-settings');
    // Browsers and operating systems leave port 1 closed: the connection is refused at once.
    $settings['nodes'] = [['host' => '127.0.0.1', 'port' => '1', 'protocol' => 'http']];
    unset($settings['nearest_node']);
    config()->set('scout.typesense.client-settings', $settings);
    app(EngineManager::class)->forgetEngines();

    $this->actingAs($this->actor)
        ->get('/scout?q=Clarissa')
        ->assertOk()
        ->assertInertia(fn (Assert $assert) => $assert
            ->component('scout-example')
            ->where('scout', ['available' => false, 'retryAfter' => 3])
            ->where('database.total', 1)
            ->where('database.hits.0.id', $this->clarissa->id));
});
