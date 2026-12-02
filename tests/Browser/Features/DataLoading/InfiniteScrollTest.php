<?php

declare(strict_types=1);

use App\Models\Contact;
use App\Models\User;

it('renders the infinite scroll page with contacts', function () {
    $user = User::factory()->create();
    $contacts = Contact::factory()->count(25)->for($user->account)->create();
    $this->actingAs($user);

    $page = visit('/features/data-loading/infinite-scroll');

    $page->assertSee('Infinite Scroll')
        ->assertSee('Scroll Mode')
        ->assertSee('Auto (default)')
        ->assertSee('Manual')
        ->assertSee($contacts->last()->email)
        ->assertNoJavaScriptErrors();
});
