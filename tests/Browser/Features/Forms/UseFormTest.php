<?php

declare(strict_types=1);

use App\Models\User;

it('renders the useForm demo page', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/forms/use-form')
        ->assertSee('useForm')
        ->assertSee('Reactive State')
        ->assertNoJavaScriptErrors();
});

it('shows validation errors on empty submit', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/forms/use-form')
        ->click('Submit')
        ->assertSee('The name field is required')
        ->assertNoJavaScriptErrors();
});

it('submits the form successfully', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/forms/use-form')
        ->fill('name', 'John Doe')
        ->fill('email', 'john@example.com')
        ->click('Submit')
        ->assertSee('Form submitted successfully')
        ->assertNoJavaScriptErrors();
});
