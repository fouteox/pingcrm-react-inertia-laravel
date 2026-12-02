<?php

declare(strict_types=1);

use App\Http\Controllers\Feature\NavigationController;
use App\Models\Contact;
use App\Models\Organization;
use App\Models\User;
use Illuminate\Support\Sleep;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    Sleep::fake();
    $this->user = User::factory()->create();
    $this->actingAs($this->user);
});

/**
 * @param  array<string, mixed>  $attributes
 */
function queryVisitContact(User $user, ?Organization $organization, array $attributes): Contact
{
    return Contact::factory()->for($user->account)->create([...$attributes, 'organization_id' => $organization?->id]);
}

it('renders the links page for QUERY visits', function () {
    $this->withHeaders(inertiaHeaders())
        ->json('QUERY', '/features/navigation/links', ['search' => 'Inertia'])
        ->assertOk()
        ->assertJsonPath('component', 'features/navigation/links');
});

it('flashes the method of each non-GET link', function (string $method) {
    $this->from('/features/navigation/links')
        ->call($method, '/features/navigation/links')
        ->assertRedirect('/features/navigation/links')
        ->assertSessionHas('inertia.flash_data.message', fn (string $message) => str_starts_with($message, $method.' request received at '));
})->with(['POST', 'PUT', 'PATCH', 'DELETE']);

it('reads the visit number of the history demo and redirects its action', function () {
    $this->get('/features/navigation/history-management?visit=3')
        ->assertInertia(fn (Assert $assert) => $assert->where('visit', 3));

    $this->post('/features/navigation/history-management')
        ->assertRedirect('/features/navigation/history-management');
});

it('caps the simulated delays', function (string $path, int $seconds) {
    $this->get($path)->assertSuccessful();

    Sleep::assertSequence([Sleep::for($seconds)->seconds()]);
})->with([
    'default async delay' => ['/features/navigation/async-slow', 2],
    'async delay above the cap' => ['/features/navigation/async-slow?delay=60', 5],
    'negative async delay' => ['/features/navigation/async-slow?delay=-4', 0],
    'instant visit target above the cap' => ['/features/navigation/instant-visit-target?delay=9', 5],
]);

it('only delays Inertia visits on the async requests page', function () {
    $this->get('/features/navigation/async-requests')->assertSuccessful();
    Sleep::assertNeverSlept();

    $this->get('/features/navigation/async-requests', inertiaHeaders())->assertSuccessful();
    Sleep::assertSequence([Sleep::for(1)->second()]);
});

describe('QUERY visits', function () {
    beforeEach(function () {
        $this->acme = Organization::factory()->for($this->user->account)->create(['name' => 'Acme']);
        $globex = Organization::factory()->for($this->user->account)->create(['name' => 'Globex']);

        queryVisitContact($this->user, $this->acme, ['first_name' => 'John', 'last_name' => 'Doe', 'is_favorite' => true]);
        queryVisitContact($this->user, $this->acme, ['first_name' => 'Jane', 'last_name' => 'Roe', 'is_favorite' => false]);
        queryVisitContact($this->user, $globex, ['first_name' => 'Jack', 'last_name' => 'Smith', 'is_favorite' => false]);
    });

    it('filters contacts with the QUERY request body', function () {
        $this->withHeaders(inertiaHeaders())
            ->json('QUERY', '/features/navigation/query-visits', [
                'organizations' => [$this->acme->id],
                'favorites' => true,
            ])
            ->assertOk()
            ->assertJsonPath('component', 'features/navigation/query-visits')
            ->assertJsonPath('props.filters.organizations', [$this->acme->id])
            ->assertJsonPath('props.filters.favorites', true)
            ->assertJsonPath('props.lastRequest.method', 'QUERY')
            ->assertJsonCount(1, 'props.contacts')
            ->assertJsonPath('props.contacts.0.name', 'John Doe')
            ->assertJsonPath('props.contacts.0.organization', 'Acme')
            ->assertJsonPath('props.contacts.0.isFavorite', true);
    });

    it('applies the QUERY request body to partial reloads', function () {
        $this->withHeaders(inertiaHeaders([
            'X-Inertia-Partial-Component' => 'features/navigation/query-visits',
            'X-Inertia-Partial-Data' => 'contacts,matches',
        ]))->json('QUERY', '/features/navigation/query-visits', ['search' => 'Jane'])
            ->assertOk()
            ->assertJsonCount(1, 'props.contacts')
            ->assertJsonPath('props.contacts.0.name', 'Jane Roe')
            ->assertJsonPath('props.matches', 1)
            ->assertJsonMissingPath('props.organizations');
    });

    it('renders every contact of the account for a plain GET visit', function () {
        Contact::factory()->count(2)->create();

        $this->get('/features/navigation/query-visits')
            ->assertInertia(fn (Assert $assert) => $assert
                ->where('lastRequest.method', 'GET')
                ->where('lastRequest.body', null)
                ->where('organizations', [['id' => $this->acme->id, 'name' => 'Acme'], ['id' => $this->acme->id + 1, 'name' => 'Globex']])
                ->has('contacts', 3)
                ->loadDeferredProps(fn (Assert $reload) => $reload->where('matches', 3))
            );
    });

    it('never matches contacts or organizations of another account', function () {
        $foreign = Organization::factory()->create(['name' => 'Initech']);
        Contact::factory()->create(['organization_id' => $foreign->id, 'first_name' => 'Jane', 'last_name' => 'Foreign']);

        $this->withHeaders(inertiaHeaders())
            ->json('QUERY', '/features/navigation/query-visits', ['search' => 'Jane', 'organizations' => [$foreign->id, $this->acme->id]])
            ->assertOk()
            ->assertJsonCount(1, 'props.contacts')
            ->assertJsonPath('props.contacts.0.name', 'Jane Roe')
            ->assertJsonCount(2, 'props.organizations');
    });

    it('hides the QUERY demo when the QUERY method is disabled', function () {
        config()->set('demo.query_method', false);

        $this->get('/features/navigation/query-visits')->assertNotFound();
    });
});

it('redirects back and to a route with flash data', function () {
    $this->from('/features/navigation/redirects')
        ->post('/features/navigation/redirects/back')
        ->assertRedirect('/features/navigation/redirects')
        ->assertInertiaFlash('message', 'Redirected back via redirect()->back()');

    $this->post('/features/navigation/redirects/to-route')
        ->assertRedirect('/features/navigation/redirects')
        ->assertInertiaFlash('message', 'Redirected via to_route()');
});

it('sends Inertia visits to the external site through a location response', function () {
    $this->post('/features/navigation/redirects/external', [], inertiaHeaders())
        ->assertStatus(409)
        ->assertHeader('X-Inertia-Location', NavigationController::EXTERNAL_URL);

    $this->post('/features/navigation/redirects/external')
        ->assertRedirect(NavigationController::EXTERNAL_URL);
});

it('redirects to a fragment and preserves the fragment of a redirect', function (string $method) {
    $this->call($method, '/features/navigation/url-fragments/redirect-hash')
        ->assertRedirect('/features/navigation/url-fragments#server-section');
})->with(['GET', 'POST']);

it('marks the page reached through a fragment-preserving redirect', function () {
    $this->get('/features/navigation/url-fragments/preserve-redirect')
        ->assertRedirect('/features/navigation/url-fragments/preserve-target');

    $this->get('/features/navigation/url-fragments/preserve-target')
        ->assertInertia(fn (Assert $assert) => $assert->where('redirectedFrom', 'preserveFragment redirect'));

    $this->get('/features/navigation/url-fragments')
        ->assertInertia(fn (Assert $assert) => $assert->missing('redirectedFrom'));
});

it('lists fifty items on the scroll management page', function () {
    $this->get('/features/navigation/scroll-management')
        ->assertInertia(fn (Assert $assert) => $assert
            ->has('items', 50)
            ->where('items.0.title', 'Item #1')
            ->where('items.49.id', 50)
        );
});
