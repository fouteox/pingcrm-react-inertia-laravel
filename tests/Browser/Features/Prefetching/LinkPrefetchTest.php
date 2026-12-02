<?php

declare(strict_types=1);

use App\Models\User;

it('renders the link prefetch page with prefetch modes', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/prefetching/link-prefetch')
        ->assertSee('Link Prefetch')
        ->assertSee('Hover Prefetch')
        ->assertSee('Click Prefetch')
        ->assertSee('Mount Prefetch')
        ->assertSee('cacheFor')
        ->assertNoJavaScriptErrors();
});
