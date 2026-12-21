<?php

declare(strict_types=1);

namespace App\Support\Reverb;

use Illuminate\Support\Facades\Log;
use Laravel\Reverb\Contracts\Logger;

/**
 * Sans --debug, Reverb branche un NullLogger : une reconnexion Redis ou
 * l'exception qui arrête son serveur ne laissent aucune trace. Ce journal
 * garde les erreurs et le cycle de vie des connexions Redis, et laisse de côté
 * le détail de chaque connexion et de chaque message WebSocket.
 */
final class ReverbLogger implements Logger
{
    public function info(string $title, ?string $message = null): void
    {
        if (! str_contains($title, 'Redis')) {
            return;
        }

        Log::info('Reverb: '.$title, array_filter(['connection' => $this->plain($message)]));
    }

    public function error(string $message): void
    {
        Log::error('Reverb: '.$this->plain($message));
    }

    public function message(string $message): void
    {
        // Un message WebSocket par ligne noierait le journal.
    }

    public function line(int $lines = 1): void
    {
        // Mise en page de la console uniquement.
    }

    private function plain(?string $message): ?string
    {
        return $message === null ? null : strip_tags($message);
    }
}
