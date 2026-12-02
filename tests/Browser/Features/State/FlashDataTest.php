<?php

declare(strict_types=1);

use App\Models\User;

it('renders the flash data page with server and client flash options', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/state/flash-data')
        ->assertSee('Flash Data')
        ->assertSee('Server-Side Flash')
        ->assertSee('Client-Side Flash')
        ->assertSee('Current Flash State')
        ->assertSee('Event Log')
        ->assertNoJavaScriptErrors();
});
