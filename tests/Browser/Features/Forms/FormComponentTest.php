<?php

declare(strict_types=1);

use App\Models\User;

it('renders the Form component demo page', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/forms/form-component')
        ->assertSee('Form Component')
        ->assertSee('Ref Methods')
        ->assertNoJavaScriptErrors();
});

it('shows render props reactive state', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/forms/form-component')
        ->assertSee('Render Props (Reactive State)')
        ->assertSee('processing')
        ->assertSee('isDirty')
        ->assertNoJavaScriptErrors();
});
