<?php

declare(strict_types=1);

use App\Models\Contact;
use App\Models\Organization;
use App\Models\User;

beforeEach(function () {
    $this->markTestSkipped('The Pest browser server does not support the QUERY method yet.');

    config(['demo.query_method' => true]);

    $user = User::factory()->create();
    $this->actingAs($user);

    $acme = Organization::factory()->for($user->account)->create(['name' => 'Acme']);
    $globex = Organization::factory()->for($user->account)->create(['name' => 'Globex']);

    Contact::factory()->for($user->account)->for($acme)->create(['first_name' => 'John', 'last_name' => 'Doe', 'is_favorite' => true]);
    Contact::factory()->for($user->account)->for($acme)->create(['first_name' => 'Jane', 'last_name' => 'Roe', 'is_favorite' => false]);
    Contact::factory()->for($user->account)->for($globex)->create(['first_name' => 'Jack', 'last_name' => 'Smith', 'is_favorite' => false]);
});

it('filters results with a QUERY visit without changing the url', function () {
    $page = visit('/features/navigation/query-visits');

    $page->assertSee('QUERY Visits')
        ->assertSee('v3.10')
        ->assertSeeIn('[data-test="request-method"]', 'GET')
        ->assertSeeIn('[data-test="matches"]', '3')
        ->click('Acme')
        ->click('form:has(#query-search) button[type="submit"]')
        ->assertSeeIn('[data-test="request-method"]', 'QUERY')
        ->assertSeeIn('[data-test="request-body"]', '"organizations"')
        ->assertSeeIn('[data-test="matches"]', '2')
        ->assertSee('John Doe')
        ->assertDontSee('Jack Smith')
        ->assertPathIs('/features/navigation/query-visits')
        ->assertQueryStringMissing('organizations')
        ->assertNoJavaScriptErrors();
});

it('replays the QUERY body when reloading the results', function () {
    $page = visit('/features/navigation/query-visits');

    $page->fill('#query-search', 'Jane')
        ->click('form:has(#query-search) button[type="submit"]')
        ->assertSeeIn('[data-test="request-method"]', 'QUERY')
        ->assertSee('Jane Roe')
        ->assertDontSee('John Doe')
        ->click('Reload Results')
        ->assertSeeIn('[data-test="request-method"]', 'QUERY')
        ->assertSeeIn('[data-test="request-body"]', '"search": "Jane"')
        ->assertSee('Jane Roe')
        ->assertDontSee('John Doe')
        ->assertNoJavaScriptErrors();
});

it('makes QUERY visits with a link and clears them with a GET visit', function () {
    $page = visit('/features/navigation/query-visits');

    $page->click('Favorite contacts')
        ->assertSeeIn('[data-test="request-method"]', 'QUERY')
        ->assertSeeIn('[data-test="matches"]', '1')
        ->assertSee('John Doe')
        ->assertDontSee('Jane Roe')
        ->click('Clear')
        ->assertSeeIn('[data-test="request-method"]', 'GET')
        ->assertSeeIn('[data-test="matches"]', '3')
        ->assertNoJavaScriptErrors();
});
