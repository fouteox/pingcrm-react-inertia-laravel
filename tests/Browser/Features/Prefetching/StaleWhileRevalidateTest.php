<?php

declare(strict_types=1);

use App\Models\User;

it('renders the stale while revalidate page', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/prefetching/stale-while-revalidate')
        ->assertSee('Stale While Revalidate')
        ->assertSee('How SWR Works')
        ->assertNoJavaScriptErrors();
});
