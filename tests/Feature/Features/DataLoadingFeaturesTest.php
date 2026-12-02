<?php

declare(strict_types=1);

use App\Models\Contact;
use App\Models\User;
use Illuminate\Support\Sleep;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    Sleep::fake();
    $this->user = User::factory()->create();
    $this->actingAs($this->user);
});

it('defers the slow props and counts only the contacts of the account', function () {
    Contact::factory()->count(3)->for($this->user->account)->create(['is_favorite' => false]);
    Contact::factory()->count(2)->for($this->user->account)->favorite()->create();
    Contact::factory()->count(4)->favorite()->create();

    $this->get('/features/data-loading/deferred-props')
        ->assertInertia(fn (Assert $assert) => $assert
            ->where('quickStat', 'Loaded instantly')
            ->missing('slowStats')
            ->missing('heavyData')
            ->missing('flakyReport')
            ->reloadOnly('slowStats', fn (Assert $reload) => $reload
                ->where('slowStats', ['totalContacts' => 5, 'totalFavorites' => 2])
            )
            ->loadDeferredProps('heavy', fn (Assert $reload) => $reload->has('heavyData', 5))
        );
});

it('rescues the flaky report until the retry header is sent', function () {
    $headers = inertiaHeaders([
        'X-Inertia-Partial-Component' => 'features/data-loading/deferred-props',
        'X-Inertia-Partial-Data' => 'flakyReport',
    ]);

    $this->get('/features/data-loading/deferred-props', $headers)
        ->assertOk()
        ->assertJsonMissingPath('props.flakyReport')
        ->assertJsonPath('rescuedProps', ['flakyReport']);

    $this->get('/features/data-loading/deferred-props', [...$headers, 'X-Force-Success' => '1'])
        ->assertOk()
        ->assertJsonPath('props.flakyReport.value', fn (int $value) => $value >= 1000 && $value <= 9999);
});

it('reloads only the requested props', function () {
    Contact::factory()->count(2)->for($this->user->account)->favorite()->create();
    Contact::factory()->create();

    $this->get('/features/data-loading/partial-reloads')
        ->assertInertia(fn (Assert $assert) => $assert
            ->has('users', 3)
            ->where('stats', ['total' => 2, 'favorites' => 2])
            ->has('timestamp')
            ->has('randomNumber')
            ->reloadOnly('stats', fn (Assert $reload) => $reload
                ->where('stats', ['total' => 2, 'favorites' => 2])
                ->missing('users')
                ->missing('timestamp')
            )
        );
});

it('scrolls through the contacts of the account ten at a time', function () {
    Contact::factory()->count(12)->for($this->user->account)->create(['is_favorite' => false]);
    Contact::factory()->count(3)->for($this->user->account)->favorite()->create();
    Contact::factory()->count(5)->favorite()->create();

    $this->get('/features/data-loading/infinite-scroll')
        ->assertInertia(fn (Assert $assert) => $assert
            ->has('contacts.data', 10)
            ->has('contacts.data.0', fn (Assert $assert) => $assert
                ->hasAll(['id', 'first_name', 'last_name', 'email', 'phone', 'organization', 'is_favorite', 'created_at'])
            )
        );

    $this->get('/features/data-loading/infinite-scroll?favorites=1')
        ->assertInertia(fn (Assert $assert) => $assert
            ->has('contacts.data', 3)
            ->where('contacts.data', fn ($contacts) => collect($contacts)->every(fn (array $contact) => $contact['is_favorite'] === true))
        );
});

it('loads each when-visible section only on demand', function () {
    Contact::factory()->count(4)->for($this->user->account)->favorite()->create();

    $this->get('/features/data-loading/when-visible')
        ->assertInertia(fn (Assert $assert) => $assert
            ->missing('section1')
            ->missing('section2')
            ->missing('section3')
            ->reloadOnly('section1', fn (Assert $reload) => $reload->has('section1', 3))
            ->reloadOnly('section2', fn (Assert $reload) => $reload->where('section2.totalContacts', 4))
            ->reloadOnly('section3', fn (Assert $reload) => $reload->has('section3', 4))
        );
});

it('polls the time without waiting for the slow random number', function () {
    Contact::factory()->count(2)->for($this->user->account)->create();

    $this->get('/features/data-loading/polling')
        ->assertInertia(fn (Assert $assert) => $assert
            ->where('contactCount', 2)
            ->has('randomNumber')
        );

    Sleep::assertSleptTimes(1);
    Sleep::fake();

    $this->get('/features/data-loading/polling', inertiaHeaders([
        'X-Inertia-Partial-Component' => 'features/data-loading/polling',
        'X-Inertia-Partial-Data' => 'currentTime',
    ]))->assertOk()->assertJsonMissingPath('props.randomNumber');

    Sleep::assertNeverSlept();
});

it('grows the merged contact list on each partial reload and resets it on demand', function () {
    $partial = inertiaHeaders([
        'X-Inertia-Partial-Component' => 'features/data-loading/prop-merging',
        'X-Inertia-Partial-Data' => 'contacts',
    ]);

    $this->get('/features/data-loading/prop-merging')
        ->assertInertia(fn (Assert $assert) => $assert
            ->has('notifications', 1)
            ->has('activities', 1)
            ->has('contacts', 1)
        );

    $this->get('/features/data-loading/prop-merging', $partial)->assertJsonCount(2, 'props.contacts');
    $this->get('/features/data-loading/prop-merging', $partial)->assertJsonCount(3, 'props.contacts');
    $this->get('/features/data-loading/prop-merging', [...$partial, 'X-Inertia-Reset' => 'contacts'])->assertJsonCount(1, 'props.contacts');

    foreach (range(1, 6) as $ignored) {
        $response = $this->get('/features/data-loading/prop-merging', $partial);
    }

    $response->assertJsonCount(5, 'props.contacts');
});

it('declares how each prop of the merging demo is merged', function () {
    $this->get('/features/data-loading/prop-merging', inertiaHeaders())
        ->assertJsonPath('mergeProps', ['notifications', 'contacts'])
        ->assertJsonPath('prependProps', ['activities'])
        ->assertJsonPath('matchPropsOn', ['contacts.id']);
});

it('only serves the two pages of the once props demo', function () {
    $this->get('/features/data-loading/once-props')
        ->assertInertia(fn (Assert $assert) => $assert
            ->where('page', 1)
            ->hasAll(['staticData', 'freshData', 'expiringData', 'aliasedData', 'dynamicData'])
        );

    $this->get('/features/data-loading/once-props/2')
        ->assertInertia(fn (Assert $assert) => $assert->where('page', 2));

    $this->get('/features/data-loading/once-props/3')->assertNotFound();
});

it('keeps optional data out of the first load and defers the rest', function () {
    Contact::factory()->count(5)->for($this->user->account)->create();

    $this->get('/features/data-loading/optional-props')
        ->assertInertia(fn (Assert $assert) => $assert
            ->where('regularData.message', 'This prop is always included in the response.')
            ->missing('optionalData')
            ->missing('deferredData')
            ->reloadOnly('optionalData', fn (Assert $reload) => $reload->has('optionalData.contacts', 3))
            ->loadDeferredProps(fn (Assert $reload) => $reload->where('deferredData.totalContacts', 5))
        );
});

it('marks the big integer response as preserved unless asked not to', function () {
    $this->get('/features/data-loading/big-integers', inertiaHeaders())
        ->assertOk()
        ->assertJsonPath('props.preserve', true)
        ->assertJsonPath('props.expectedOrderId', '900719925474099988')
        ->assertJsonPath('preserveBigIntegers', true)
        ->assertJsonPath('props.orderId', ['$bigint' => '900719925474099988'])
        ->assertJsonPath('props.customerId', 42);

    $this->get('/features/data-loading/big-integers?preserve=0', inertiaHeaders())
        ->assertOk()
        ->assertJsonPath('props.preserve', false)
        ->assertJsonPath('props.orderId', 900719925474099988)
        ->assertJsonMissingPath('preserveBigIntegers');
});

it('echoes a submitted big integer without losing precision', function () {
    $this->from('/features/data-loading/big-integers')
        ->post('/features/data-loading/big-integers', ['id' => '900719925474099988'])
        ->assertRedirect('/features/data-loading/big-integers')
        ->assertInertiaFlash('receivedOrderId', '900719925474099988');

    $this->post('/features/data-loading/big-integers', ['id' => 'abc'])->assertSessionHasErrors('id');
});
