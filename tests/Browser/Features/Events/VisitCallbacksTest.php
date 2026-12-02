<?php

declare(strict_types=1);

use App\Models\User;

it('renders the visit callbacks page', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/events/visit-callbacks')
        ->assertSee('Visit Callbacks')
        ->assertSee('Trigger Callbacks')
        ->assertSee('Available Callbacks')
        ->assertNoJavaScriptErrors();
});
