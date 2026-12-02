<?php

declare(strict_types=1);

use App\Models\Account;
use App\Models\Contact;
use App\Models\Organization;
use App\Models\User;
use Inertia\Support\Header;
use Inertia\Testing\AssertableInertia as Assert;
use Laravel\Scout\EngineManager;
use Laravel\Scout\Engines\TypesenseEngine;
use Typesense\ApiCall;
use Typesense\Client;
use Typesense\Collections;
use Typesense\Exceptions\TypesenseClientError;

beforeEach(function () {
    config()->set('scout.prefix', '');

    $this->account = Account::create(['name' => 'Acme Corporation']);
    $this->user = User::factory()->for($this->account)->create();
    $this->organization = Organization::factory()->for($this->account)->create(['name' => 'Mayert Group']);
    $this->clarissa = Contact::factory()->for($this->account)->for($this->organization)->create([
        'first_name' => 'Clarissa', 'last_name' => 'Ullrich', 'email' => 'clarissa@acme.test',
    ]);
    $this->dustin = Contact::factory()->for($this->account)->create([
        'first_name' => 'Dustin', 'last_name' => 'Gleason', 'email' => 'dustin@acme.test',
    ]);

    $foreignAccount = Account::create(['name' => 'Globex Corporation']);
    $this->foreignContact = Contact::factory()
        ->for($foreignAccount)
        ->for(Organization::factory()->for($foreignAccount)->create(['name' => 'Mayert Holdings']))
        ->create(['first_name' => 'Clarissa', 'last_name' => 'Foreign', 'email' => 'clarissa@globex.test']);
});

/**
 * Remplace Typesense par une réponse fournie par le test, en gardant le
 * moteur Scout réel : la requête traverse tout le chemin de Filterable.
 */
function fakeScoutExampleTypesense(Closure $response): void
{
    $api = Mockery::mock(ApiCall::class);
    $client = Mockery::mock(Client::class);

    $api->shouldReceive('get')->once()->with('/collections/contacts/documents/search', Mockery::type('array'))
        ->andReturnUsing(fn (string $path, array $parameters): array => $response($parameters));
    $client->shouldReceive('getCollections')->once()->andReturn(new Collections($api));

    app()->instance(Client::class, $client);
    app(EngineManager::class)->extend('typesense', fn () => new TypesenseEngine($client, 1000));
    config()->set('scout.driver', 'typesense');
}

it('redirects guests to the login page', function () {
    $this->get('/scout')->assertRedirect(route('login'));
});

it('renders the page without results until a query is typed', function () {
    $this->actingAs($this->user)
        ->get('/scout')
        ->assertSuccessful()
        ->assertInertia(fn (Assert $assert) => $assert
            ->component('scout-example')
            ->where('query', '')
            ->where('engine', 'collection')
            ->where('scout', null)
            ->where('database', null)
            ->where('examples.0.kind', 'typo')
            ->where('examples.0.source', 'Clarissa'));
});

it('answers a query from Scout and from the LIKE within the account only', function () {
    $this->actingAs($this->user)
        ->get('/scout?q=Clarissa')
        ->assertSuccessful()
        ->assertInertia(fn (Assert $assert) => $assert
            ->where('query', 'Clarissa')
            ->where('scout.available', true)
            ->where('scout.total', 1)
            ->has('scout.hits', 1)
            ->where('scout.hits.0.id', $this->clarissa->id)
            ->where('scout.hits.0.organization_name', 'Mayert Group')
            ->where('database.total', 1)
            ->has('database.hits', 1)
            ->where('database.hits.0', [
                'id' => $this->clarissa->id,
                'first_name' => 'Clarissa',
                'last_name' => 'Ullrich',
                'email' => 'clarissa@acme.test',
                'organization_name' => 'Mayert Group',
            ]));
});

it('finds a word of the organization name through Scout and not through the LIKE', function () {
    $this->actingAs($this->user)
        ->get('/scout?q=mayert')
        ->assertInertia(fn (Assert $assert) => $assert
            ->where('scout.total', 1)
            ->where('scout.hits.0.id', $this->clarissa->id)
            ->where('database.total', 0)
            ->where('database.hits', []));
});

it('reports neither a search time nor highlights with the collection driver, which tolerates no typo', function () {
    $this->actingAs($this->user)
        ->get('/scout?q=Clarissa', inertiaHeaders())
        ->assertJsonPath('props.scout.searchTimeMs', null)
        ->assertJsonPath('props.scout.hits.0.highlights', []);

    $this->get('/scout?q=Calrissa')
        ->assertInertia(fn (Assert $assert) => $assert
            ->where('scout.total', 0)
            ->where('database.total', 0));
});

it('finds a fragment from the middle of a word through the LIKE', function () {
    $this->actingAs($this->user)
        ->get('/scout?q=acme.test')
        ->assertInertia(fn (Assert $assert) => $assert
            ->where('database.total', 2)
            ->where('database.hits.0.id', $this->dustin->id)
            ->where('database.hits.1.id', $this->clarissa->id));
});

it('leaves trashed contacts out of both answers', function () {
    $this->clarissa->delete();

    $this->actingAs($this->user)
        ->get('/scout?q=Clarissa')
        ->assertInertia(fn (Assert $assert) => $assert
            ->where('scout.total', 0)
            ->where('database.total', 0));
});

it('lists the first results only and still reports every match', function () {
    Contact::factory(11)->for($this->account)->create(['first_name' => 'Common']);

    $this->actingAs($this->user)
        ->get('/scout?q=Common&page=2')
        ->assertInertia(fn (Assert $assert) => $assert
            ->where('scout.total', 11)
            ->has('scout.hits', 8)
            ->where('database.total', 11)
            ->has('database.hits', 8));
});

it('normalizes the query', function (string $url, string $expected) {
    $this->actingAs($this->user)
        ->get($url)
        ->assertSuccessful()
        ->assertInertia(fn (Assert $assert) => $assert->where('query', $expected));
})->with([
    'trimmed' => ['/scout?q=%20Clarissa%20', 'Clarissa'],
    'blank' => ['/scout?q=%20%20', ''],
    'array' => ['/scout?q[]=Clarissa', ''],
    'too long' => ['/scout?q='.str_repeat('a', 150), str_repeat('a', 100)],
    'invalid UTF-8' => ['/scout?q=Cl%FFa', 'Cl?a'],
]);

it('leaves the examples out of the partial reloads sent while typing', function () {
    $this->actingAs($this->user)
        ->get('/scout?q=Clarissa', inertiaHeaders([
            Header::PARTIAL_COMPONENT => 'scout-example',
            Header::PARTIAL_ONLY => 'query,scout,database',
        ]))
        ->assertSuccessful()
        ->assertJsonPath('props.query', 'Clarissa')
        ->assertJsonPath('props.scout.total', 1)
        ->assertJsonPath('props.database.total', 1)
        ->assertJsonMissingPath('props.examples');
});

it('searches the active Typesense collection with the filters of the CRM lists and reports what the engine says', function () {
    fakeScoutExampleTypesense(function (array $parameters): array {
        expect($parameters['q'])->toBe('Calrissa')
            ->and($parameters['page'])->toBe(1)
            ->and($parameters['per_page'])->toBe(8)
            ->and($parameters['sort_by'])->toBe('last_name:asc,first_name:asc')
            ->and($parameters['filter_curated_hits'])->toBeTrue()
            ->and(explode(' && ', $parameters['filter_by']))->toEqualCanonicalizing([
                'account_id:='.$this->account->id, 'search_deleted:=false', 'search_revision:>=0', '__soft_deleted:=0',
            ]);

        return [
            'found' => 1,
            'search_time_ms' => 3,
            'hits' => [[
                'document' => ['id' => (string) $this->clarissa->id],
                'highlight' => [
                    'first_name' => ['matched_tokens' => ['Clarissa'], 'snippet' => '<mark>Clarissa</mark>'],
                    'organization_name' => ['matched_tokens' => ['Mayert'], 'snippet' => 'The <mark>Mayert</mark> Group <b>x</b>'],
                ],
            ]],
        ];
    });

    $this->actingAs($this->user)
        ->get('/scout?q=Calrissa&page=3', inertiaHeaders())
        ->assertSuccessful()
        ->assertJsonPath('props.engine', 'typesense')
        ->assertJsonPath('props.scout.available', true)
        ->assertJsonPath('props.scout.total', 1)
        ->assertJsonPath('props.scout.searchTimeMs', 3)
        ->assertJsonPath('props.scout.hits.0.id', $this->clarissa->id)
        ->assertJsonPath('props.scout.hits.0.highlights', [
            'first_name' => [['text' => 'Clarissa', 'match' => true]],
            'organization_name' => [
                ['text' => 'The ', 'match' => false],
                ['text' => 'Mayert', 'match' => true],
                ['text' => ' Group <b>x</b>', 'match' => false],
            ],
        ])
        ->assertJsonPath('props.database.total', 0);
});

it('never shows a contact of another account even when the index returns it', function () {
    fakeScoutExampleTypesense(fn (): array => [
        'found' => 2,
        'search_time_ms' => 1,
        'hits' => [
            ['document' => ['id' => (string) $this->foreignContact->id]],
            ['document' => ['id' => (string) $this->clarissa->id]],
        ],
    ]);

    $this->actingAs($this->user)
        ->get('/scout?q=Clarissa')
        ->assertInertia(fn (Assert $assert) => $assert
            ->has('scout.hits', 1)
            ->where('scout.hits.0.id', $this->clarissa->id));
});

it('shows a degraded Scout column while the LIKE keeps answering when the index is unavailable', function () {
    fakeScoutExampleTypesense(fn (): array => throw new TypesenseClientError('Search temporarily unavailable', 503));

    $this->actingAs($this->user)
        ->get('/scout?q=Clarissa')
        ->assertSuccessful()
        ->assertInertia(fn (Assert $assert) => $assert
            ->component('scout-example')
            ->where('scout', ['available' => false, 'retryAfter' => 3])
            ->where('database.total', 1)
            ->where('database.hits.0.id', $this->clarissa->id));
});

it('shares the rate limit of the feature pages', function () {
    $this->actingAs($this->user);

    foreach (range(1, 120) as $ignored) {
        $this->get('/scout')->assertSuccessful();
    }

    $this->from('/scout')
        ->get('/scout')
        ->assertRedirect(route('dashboard'))
        ->assertInertiaFlash('error', __('Sorry, you are making too many requests to our servers.'));

    $this->get('/features/state/remember')->assertRedirect(route('dashboard'));
    $this->get('/contacts')->assertSuccessful();
});

it('gives the partial reloads of the search their own higher limit', function () {
    $this->actingAs($this->user);
    $partialReload = inertiaHeaders([
        Header::PARTIAL_COMPONENT => 'scout-example',
        Header::PARTIAL_ONLY => 'query,scout,database',
    ]);

    foreach (range(1, 121) as $ignored) {
        $this->get('/scout?q=Clarissa', $partialReload)->assertOk();
    }
});
