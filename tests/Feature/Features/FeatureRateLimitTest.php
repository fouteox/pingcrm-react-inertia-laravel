<?php

declare(strict_types=1);

use App\Events\ReactionAdded;
use App\Models\User;
use Illuminate\Support\Facades\Event;
use Inertia\Support\Header;

beforeEach(function () {
    $this->actingAs(User::factory()->create());
});

it('sends a throttled feature visit to the dashboard with a visible error', function () {
    foreach (range(1, 120) as $ignored) {
        $this->get('/features/state/remember')->assertSuccessful();
    }

    $this->from('/features/state/remember')
        ->get('/features/state/remember')
        ->assertRedirect(route('dashboard'))
        ->assertInertiaFlash('error', __('Sorry, you are making too many requests to our servers.'));

    $this->get('/')->assertSuccessful();
    $this->get('/contacts')->assertSuccessful();
});

it('gives partial reloads of the feature pages their own higher limit', function () {
    $partialReload = inertiaHeaders([
        Header::PARTIAL_COMPONENT => 'features/data-loading/polling',
        Header::PARTIAL_ONLY => 'currentTime',
    ]);

    foreach (range(1, 600) as $ignored) {
        $this->get('/features/data-loading/polling', $partialReload)->assertOk();
    }

    $this->get('/features/state/remember')->assertSuccessful();
    $this->get('/features/data-loading/polling', $partialReload)->assertRedirect(route('dashboard'));
});

it('answers a throttled JSON call with a plain 429', function () {
    Event::fake([ReactionAdded::class]);

    foreach (range(1, 30) as $ignored) {
        $this->postJson('/features/data-loading/live-props/reactions', ['reaction' => 'heart'])->assertNoContent();
    }

    $this->postJson('/features/data-loading/live-props/reactions', ['reaction' => 'heart'])
        ->assertTooManyRequests()
        ->assertJsonPath('message', __('Sorry, you are making too many requests to our servers.'))
        ->assertHeader('Retry-After');

    Event::assertDispatchedTimes(ReactionAdded::class, 30);
});
