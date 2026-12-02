<?php

declare(strict_types=1);

use App\Models\Contact;
use App\Models\Organization;
use App\Models\User;
use Laravel\Scout\EngineManager;
use Laravel\Scout\Engines\TypesenseEngine;
use Typesense\ApiCall;
use Typesense\Client;
use Typesense\Collections;
use Typesense\Exceptions\TypesenseClientError;

beforeEach(function () {
    config()->set('scout.prefix', '');

    $this->actor = User::factory()->create();
    $this->clarissa = Contact::factory()
        ->for($this->actor->account)
        ->for(Organization::factory()->for($this->actor->account)->create(['name' => 'Mayert Group']))
        ->create(['first_name' => 'Clarissa', 'last_name' => 'Ullrich', 'email' => 'clarissa@acme.test']);
    Contact::factory()->for($this->actor->account)->create([
        'first_name' => 'Dustin', 'last_name' => 'Gleason', 'email' => 'dustin@example.net',
    ]);
    $this->actingAs($this->actor);
});

it('is reached from the Laravel section and compares both answers as the visitor types', function () {
    visit('/reverb')
        ->click('[data-slot="sidebar-content"] [data-slot="sidebar-menu-button"][href="/scout"]')
        ->assertPathIs('/scout')
        ->assertAttribute('[data-slot="sidebar-content"] [data-slot="sidebar-menu-button"][href="/scout"]', 'aria-current', 'page')
        ->assertSee('Search your contacts')
        ->assertSeeIn('[data-column="scout"]', 'Type a query or pick an example')
        ->assertSeeIn('[data-column="like"]', 'Type a query or pick an example')
        ->type('[aria-label="Search"]', 'mayert')
        ->assertQueryStringHas('q', 'mayert')
        ->assertSeeIn('[data-column="scout"]', 'Clarissa Ullrich')
        ->assertSeeIn('[data-column="scout"] [data-slot="total"]', '1')
        ->assertSeeIn('[data-column="scout"]', 'filters the rows in PHP')
        ->assertSeeIn('[data-column="like"] [data-slot="total"]', '0')
        ->assertSeeIn('[data-column="like"]', 'No row contains "mayert".')
        ->click('[aria-label="Clear"]')
        ->assertQueryStringMissing('q')
        ->assertSeeIn('[data-column="like"]', 'Type a query or pick an example')
        ->assertValue('[aria-label="Search"]', '')
        ->assertNoJavaScriptErrors();
});

it('runs the examples built from the contacts of the account', function () {
    visit('/scout')
        ->assertSeeIn('[data-example="typo"]', 'Clairssa')
        ->assertSeeIn('[data-example="organization"]', 'A word from the organization "Mayert Group"')
        ->click('[data-example="fragment"]')
        ->assertValue('[aria-label="Search"]', 'acme.test')
        ->assertQueryStringHas('q', 'acme.test')
        ->assertSeeIn('[data-column="like"]', 'Clarissa Ullrich')
        ->click('[data-example="organization"]')
        ->assertQueryStringHas('q', 'Mayert')
        ->assertSeeIn('[data-column="scout"]', 'Clarissa Ullrich')
        ->assertSeeIn('[data-column="like"]', 'No row contains "Mayert".')
        ->assertSeeIn('[data-example="typo"]', 'Clairssa')
        ->click('main a[href="/contacts"]')
        ->assertPathIs('/contacts')
        ->assertNoJavaScriptErrors();
});

it('renders a shared search in French', function () {
    visit('/scout?q=mayert')
        ->withLocale('fr-FR')
        ->assertSee('Cherchez dans vos contacts')
        ->assertValue('[aria-label="Rechercher"]', 'mayert')
        ->assertSeeIn('[data-column="scout"]', 'Clarissa Ullrich')
        ->assertSeeIn('[data-column="like"]', 'Aucune ligne ne contient « mayert ».')
        ->assertSeeIn('[data-example="typo"]', 'Deux lettres interverties dans « Clarissa »')
        ->assertSee('Là où le LIKE gagne.')
        ->assertDontSee('Search your contacts')
        ->assertNoJavaScriptErrors();
});

it('degrades the Scout column while the index is down and shows what Typesense reports once it is back', function () {
    $available = false;
    $api = Mockery::mock(ApiCall::class);
    $client = Mockery::mock(Client::class);
    $api->shouldReceive('get')->andReturnUsing(function () use (&$available): array {
        if (! $available) {
            throw new TypesenseClientError('Search temporarily unavailable', 503);
        }

        return [
            'found' => 1,
            'search_time_ms' => 3,
            'hits' => [[
                'document' => ['id' => (string) $this->clarissa->id],
                'highlight' => ['first_name' => ['matched_tokens' => ['Clarissa'], 'snippet' => '<mark>Clarissa</mark>']],
            ]],
        ];
    });
    $client->shouldReceive('getCollections')->andReturn(new Collections($api));
    app()->instance(Client::class, $client);
    app(EngineManager::class)->extend('typesense', fn () => new TypesenseEngine($client, 1000));
    config()->set('scout.driver', 'typesense');

    $page = visit('/scout?q=Calrissa')
        ->assertSeeIn('[data-column="scout"]', 'The search index is unavailable.')
        ->assertSeeIn('[data-column="like"]', 'No row contains "Calrissa".')
        ->assertMissing('[data-column="scout"] [data-slot="hits"]');

    $available = true;

    $page->click('Try again')
        ->assertSeeIn('[data-column="scout"] mark', 'Clarissa')
        ->assertSeeIn('[data-column="scout"]', 'Clarissa Ullrich')
        ->assertSeeIn('[data-column="scout"] [data-slot="search-time"]', '3 ms')
        ->assertDontSee('The search index is unavailable.')
        ->assertDontSee('filters the rows in PHP')
        ->assertNoJavaScriptErrors();
});
