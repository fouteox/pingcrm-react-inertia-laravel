<?php

declare(strict_types=1);

use App\Models\User;

it('renders the remember page with form state and counter', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/state/remember')
        ->assertSee('Remember')
        ->assertSee('useRemember()')
        ->assertSee('Remembered Form State')
        ->assertSee('Remembered Counter')
        ->assertNoJavaScriptErrors();
});
