<?php

declare(strict_types=1);

use App\Models\User;

it('renders the progress bar page', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/events/progress')
        ->assertSee('Progress Bar')
        ->assertSee('Trigger Progress')
        ->assertSee('Configuration')
        ->assertSee('Per-Visit Control')
        ->assertNoJavaScriptErrors();
});
