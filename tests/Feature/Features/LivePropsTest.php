<?php

declare(strict_types=1);

use App\Events\CounterTicked;
use App\Events\ReactionAdded;
use App\Events\VoteCast;
use App\Jobs\BroadcastLiveTicks;
use App\Models\LiveTick;
use App\Models\User;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Sleep;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    Event::fake([VoteCast::class, ReactionAdded::class, CounterTicked::class]);
    Sleep::fake();
    $this->actingAs(User::factory()->create());
});

it('counts one vote per visitor and moves it when they vote again', function () {
    $this->post(route('features.data-loading.live-props.votes'), ['framework' => 'vue'])->assertNoContent();
    $this->post(route('features.data-loading.live-props.votes'), ['framework' => 'vue'])->assertNoContent();
    $this->post(route('features.data-loading.live-props.votes'), ['framework' => 'react'])->assertNoContent();

    $this->get(route('features.data-loading.live-props'))
        ->assertInertia(fn (Assert $assert) => $assert
            ->component('features/data-loading/live-props')
            ->where('votes', ['vue' => 0, 'react' => 1, 'svelte' => 0])
            ->where('yourVote', 'react')
        );

    Event::assertDispatchedTimes(VoteCast::class, 2);
    Event::assertDispatched(VoteCast::class, fn (VoteCast $event) => $event->framework === 'react' && str_starts_with($event->visitor, 'Visitor '));
});

it('gives every browser session its own vote', function () {
    $this->withSession(['live-props.visitor' => 'Visitor A'])
        ->post(route('features.data-loading.live-props.votes'), ['framework' => 'vue']);

    $this->withSession(['live-props.visitor' => 'Visitor B'])
        ->post(route('features.data-loading.live-props.votes'), ['framework' => 'svelte']);

    $this->get(route('features.data-loading.live-props'))
        ->assertInertia(fn (Assert $assert) => $assert
            ->where('visitor', 'Visitor B')
            ->where('votes', ['vue' => 1, 'react' => 0, 'svelte' => 1])
            ->where('yourVote', 'svelte')
        );
});

it('broadcasts the new reaction counts with the event', function () {
    $this->post(route('features.data-loading.live-props.reactions'), ['reaction' => 'party'])->assertNoContent();
    $this->post(route('features.data-loading.live-props.reactions'), ['reaction' => 'party'])->assertNoContent();

    Event::assertDispatched(ReactionAdded::class, fn (ReactionAdded $event) => $event->reaction === 'party'
        && $event->broadcastWith()['__inertia']['props']['reactions'] === ['thumbsUp' => 0, 'party' => 2, 'heart' => 0, 'rocket' => 0]);
});

it('rejects unknown options', function () {
    $this->post(route('features.data-loading.live-props.votes'), ['framework' => 'angular'])->assertSessionHasErrors('framework');
    $this->post(route('features.data-loading.live-props.reactions'), ['reaction' => 'skull'])->assertSessionHasErrors('reaction');
});

it('queues a single burst of ticks however often it is requested', function () {
    Queue::fake();

    $this->post(route('features.data-loading.live-props.ticks'))->assertNoContent();
    $this->post(route('features.data-loading.live-props.ticks'))->assertNoContent();

    Queue::assertPushedTimes(BroadcastLiveTicks::class, 1);
    expect(LiveTick::count())->toBe(0);
});

it('ticks twenty times over four seconds when the burst runs', function () {
    $this->post(route('features.data-loading.live-props.ticks'))->assertNoContent();

    expect(LiveTick::count())->toBe(20);
    Event::assertDispatchedTimes(CounterTicked::class, 20);
    Sleep::assertSleptTimes(20);

    $this->get(route('features.data-loading.live-props'))
        ->assertInertia(fn (Assert $assert) => $assert->where('ticks', 20)->where('slowTicks', 20));
});

it('broadcasts every live event on the shared public channel', function (object $event) {
    expect($event->broadcastOn()->name)->toBe('live-props');
})->with([
    fn () => new VoteCast('Visitor A', 'vue'),
    fn () => new ReactionAdded('Visitor A', 'heart', ['heart' => 1]),
    fn () => new CounterTicked,
]);

it('declares which event refreshes each live prop', function () {
    $this->get(route('features.data-loading.live-props'), inertiaHeaders())
        ->assertOk()
        ->assertJsonPath('liveProps.votes.listeners.0.channel.name', 'live-props')
        ->assertJsonPath('liveProps.votes.listeners.0.channel.type', 'public')
        ->assertJsonStructure(['liveProps' => ['votes', 'yourVote', 'reactions', 'ticks', 'slowTicks']]);
});
