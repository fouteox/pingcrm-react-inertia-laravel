<?php

declare(strict_types=1);

use App\Models\User;

it('renders the precognition demo page', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/forms/precognition')
        ->assertSee('Precognition')
        ->assertSee('Create Account')
        ->assertSee('Field Status')
        ->assertNoJavaScriptErrors();
});
