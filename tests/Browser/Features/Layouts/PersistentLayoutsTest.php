<?php

declare(strict_types=1);

use App\Models\User;

it('renders the persistent layouts page with layout state', function () {
    $this->actingAs(User::factory()->create());

    $page = visit('/features/layouts/persistent-layouts');

    $page->assertSee('Persistent Layouts')
        ->assertSee('Stopwatch')
        ->assertSee('Counter')
        ->assertSee('Page 1 State')
        ->assertSee('How It Works')
        ->assertNoJavaScriptErrors();
});

it('renders page two of persistent layouts', function () {
    $this->actingAs(User::factory()->create());

    $page = visit('/features/layouts/persistent-layouts/page-2');

    $page->assertSee('Persistent Layouts')
        ->assertSee('Stopwatch')
        ->assertSee('Page 2 State')
        ->assertSee('What Persists')
        ->assertNoJavaScriptErrors();
});

it('keeps the layout state while the page state resets between both pages', function () {
    $this->actingAs(User::factory()->create());

    $page = visit('/features/layouts/persistent-layouts');

    // Le chronomètre ne quitte 0:00 qu'une fois le layout hydraté : les clics qui suivent sont alors pris en compte.
    $page->assertDontSee('0:00')
        ->click('[aria-label="Increment layout counter"]')
        ->click('[aria-label="Increment page counter"]')
        ->assertSeeIn('[data-test="layout-counter"]', '1')
        ->assertSeeIn('[data-test="page-counter"]', '1')
        ->click('Page 2')
        ->assertSee('Page 2 State')
        ->assertSeeIn('[data-test="layout-counter"]', '1')
        ->click('Page 1')
        ->assertSee('Page 1 State')
        ->assertSeeIn('[data-test="layout-counter"]', '1')
        ->assertSeeIn('[data-test="page-counter"]', '0')
        ->assertNoJavaScriptErrors();
});
