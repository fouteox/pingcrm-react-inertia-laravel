<?php

declare(strict_types=1);

use App\Models\User;

it('renders the useHttp page', function () {
    $this->actingAs(User::factory()->create());

    visit('/features/http/use-http')
        ->assertSee('useHttp')
        ->assertSee('API Request Demo')
        ->assertSee('Reactive State')
        ->assertSee('useHttp vs useForm')
        ->assertNoJavaScriptErrors();
});
