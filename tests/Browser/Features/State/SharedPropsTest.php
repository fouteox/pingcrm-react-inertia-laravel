<?php

declare(strict_types=1);

use App\Models\User;

it('renders the shared props page with usePage data', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/state/shared-props')
        ->assertSee('Shared Props')
        ->assertSee('Current Shared Props')
        ->assertSee('usePage() Data')
        ->assertSee('Server Configuration')
        ->assertNoJavaScriptErrors();
});
