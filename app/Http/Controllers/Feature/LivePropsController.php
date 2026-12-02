<?php

declare(strict_types=1);

namespace App\Http\Controllers\Feature;

use App\Events\CounterTicked;
use App\Events\ReactionAdded;
use App\Events\VoteCast;
use App\Http\Controllers\Controller;
use App\Models\LiveReaction;
use App\Models\LiveTick;
use App\Models\LiveVote;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Sleep;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

final class LivePropsController extends Controller
{
    /** @var list<string> */
    private const array FRAMEWORKS = ['vue', 'react', 'svelte'];

    /** @var list<string> */
    private const array REACTIONS = ['thumbsUp', 'party', 'heart', 'rocket'];

    public function show(Request $request): Response
    {
        $visitor = $this->visitor($request);

        // Every visitor shares one public channel, so a vote in one browser
        // refreshes the poll for everyone else on the page
        return Inertia::render('features/data-loading/live-props', [
            'visitor' => $visitor,
            'votes' => Inertia::live(fn (): array => $this->votes(), on: VoteCast::class),
            // Resolved for each visitor, which is why it refreshes rather than travelling with the event
            'yourVote' => Inertia::live(fn (): mixed => LiveVote::query()->where('visitor', $visitor)->value('framework'), on: VoteCast::class),
            'reactions' => Inertia::live(fn (): array => $this->reactions(), on: ReactionAdded::class),
            'ticks' => Inertia::live(fn (): int => LiveTick::query()->count(), on: CounterTicked::class),
            'slowTicks' => Inertia::live(fn (): int => LiveTick::query()->count(), on: CounterTicked::class, throttle: 3000),
        ]);
    }

    public function castVote(Request $request): HttpResponse
    {
        $validated = $request->validate([
            'framework' => ['required', Rule::in(self::FRAMEWORKS)],
            'toOthers' => ['boolean'],
        ]);

        $visitor = $this->visitor($request);

        // One vote per visitor, so voting again moves the vote
        $vote = LiveVote::query()->updateOrCreate(['visitor' => $visitor], ['framework' => $validated['framework']]);

        if (! $vote->wasRecentlyCreated && ! $vote->wasChanged('framework')) {
            return response()->noContent();
        }

        $broadcast = broadcast(new VoteCast($visitor, $validated['framework']));

        if ($request->boolean('toOthers')) {
            $broadcast->toOthers();
        }

        return response()->noContent();
    }

    public function addReaction(Request $request): HttpResponse
    {
        $validated = $request->validate([
            'reaction' => ['required', Rule::in(self::REACTIONS)],
        ]);

        $visitor = $this->visitor($request);

        LiveReaction::query()->create(['visitor' => $visitor, 'reaction' => $validated['reaction']]);

        broadcast(new ReactionAdded($visitor, $validated['reaction'], $this->reactions()));

        return response()->noContent();
    }

    public function burstTicks(): HttpResponse
    {
        // Broadcast after the response, so the page sees the events arrive over time
        dispatch(function (): void {
            foreach (range(1, 20) as $tick) {
                LiveTick::query()->create();

                broadcast(new CounterTicked);

                Sleep::for(200)->milliseconds();
            }
        })->afterResponse();

        return response()->noContent();
    }

    private function visitor(Request $request): string
    {
        // Everyone shares the demo login, so each browser session is its own visitor
        return $request->session()->remember('live-props.visitor', fn (): string => 'Visitor '.Str::upper(Str::random(6)));
    }

    /**
     * @return array<string, int>
     */
    private function votes(): array
    {
        $votes = LiveVote::query()->toBase()
            ->selectRaw('framework, count(*) as total')
            ->groupBy('framework')
            ->pluck('total', 'framework');

        return collect(self::FRAMEWORKS)
            ->mapWithKeys(fn (string $framework): array => [$framework => (int) $votes->get($framework, 0)])
            ->all();
    }

    /**
     * @return array<string, int>
     */
    private function reactions(): array
    {
        $reactions = LiveReaction::query()->toBase()
            ->selectRaw('reaction, count(*) as total')
            ->groupBy('reaction')
            ->pluck('total', 'reaction');

        return collect(self::REACTIONS)
            ->mapWithKeys(fn (string $reaction): array => [$reaction => (int) $reactions->get($reaction, 0)])
            ->all();
    }
}
