<?php

declare(strict_types=1);

use App\Models\User;

it('renders the cache management page with flush actions', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/prefetching/cache-management')
        ->assertSee('Cache Management')
        ->assertSee('Cache Tags')
        ->assertSee('Flush All Cache')
        ->assertNoJavaScriptErrors();
});
