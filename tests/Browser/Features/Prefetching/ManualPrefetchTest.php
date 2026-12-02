<?php

declare(strict_types=1);

use App\Models\User;

it('renders the manual prefetch page with the router API', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/prefetching/manual-prefetch')
        ->assertSee('Manual Prefetch')
        ->assertSee('router.prefetch()')
        ->assertNoJavaScriptErrors();
});
