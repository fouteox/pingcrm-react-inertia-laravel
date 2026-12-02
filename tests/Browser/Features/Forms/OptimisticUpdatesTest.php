<?php

declare(strict_types=1);

use App\Models\Contact;
use App\Models\User;

it('renders the optimistic updates demo page', function () {
    $user = User::factory()->create();
    $this->actingAs($user);
    Contact::factory(5)->for($user->account)->create();

    $page = visit('/features/forms/optimistic-updates');

    $page->assertSee('Optimistic Updates')
        ->assertSee('Event Log')
        ->assertNoJavaScriptErrors();
});

it('shows contacts list', function () {
    $user = User::factory()->create();
    $this->actingAs($user);
    Contact::factory()->for($user->account)->create(['first_name' => 'Alice', 'last_name' => 'Test']);

    $page = visit('/features/forms/optimistic-updates');

    $page->assertSee('Alice Test')
        ->assertNoJavaScriptErrors();
});
