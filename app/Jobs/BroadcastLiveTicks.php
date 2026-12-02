<?php

declare(strict_types=1);

namespace App\Jobs;

use App\Events\CounterTicked;
use App\Models\LiveTick;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldBeUnique;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\Attributes\Timeout;
use Illuminate\Queue\Attributes\Tries;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Sleep;

/**
 * Rafale d'événements de la page des props en direct. Elle dure quatre
 * secondes : en file d'attente, elle n'occupe pas un worker Octane après la
 * réponse. Une seule rafale tourne à la fois, pour que des clics répétés ne
 * remplissent pas la file.
 */
#[Tries(1)]
#[Timeout(30)]
final class BroadcastLiveTicks implements ShouldBeUnique, ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable;

    public const int TICKS = 20;

    /**
     * Durée du verrou d'unicité, au cas où le job ne le relâcherait pas.
     */
    public int $uniqueFor = 30;

    public function handle(): void
    {
        foreach (range(1, self::TICKS) as $tick) {
            LiveTick::query()->create();

            broadcast(new CounterTicked);

            Sleep::for(200)->milliseconds();
        }
    }
}
