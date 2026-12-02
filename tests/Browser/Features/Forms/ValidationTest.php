<?php

declare(strict_types=1);

use App\Models\User;

it('renders the validation demo page', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/forms/validation')
        ->assertSee('Validation')
        ->assertSee('Server-Side Validation')
        ->assertSee('Error Bags')
        ->assertNoJavaScriptErrors();
});

it('shows validation errors for the primary form', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/forms/validation')
        ->click('Submit')
        ->assertSee('Please enter your full name')
        ->assertNoJavaScriptErrors();
});
