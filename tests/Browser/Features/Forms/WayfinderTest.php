<?php

declare(strict_types=1);

use App\Models\Contact;
use App\Models\User;

it('renders the Wayfinder demo page', function () {
    $user = User::factory()->create();
    Contact::factory()->for($user->account)->create();
    $this->actingAs($user);

    $page = visit('/features/forms/wayfinder');

    $page->assertSee('Wayfinder')
        ->assertSee('Hardcoded URL')
        ->assertSee('Controller Action')
        ->assertSee('Named Route')
        ->assertNoJavaScriptErrors();
});

it('submits a Wayfinder mini form through its controller action', function () {
    $user = User::factory()->create();
    Contact::factory()->for($user->account)->create();
    $this->actingAs($user);

    visit('/features/forms/wayfinder')
        ->assertSee('Controller Action')
        ->wait(1)
        ->fill('#ac-name', 'Ada Lovelace')
        ->keys('#ac-name', 'Enter')
        ->assertSee('Form submitted successfully! Name: Ada Lovelace')
        ->assertNoJavaScriptErrors();
});

it('shows Wayfinder form and route parameter examples', function () {
    $user = User::factory()->create();
    Contact::factory()->for($user->account)->create();
    $this->actingAs($user);

    $page = visit('/features/forms/wayfinder');

    $page->assertSee('With route parameters')
        ->assertSee('Precognition')
        ->assertNoJavaScriptErrors();
});
