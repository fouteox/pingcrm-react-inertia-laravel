<?php

declare(strict_types=1);

use App\Support\Reverb\ReverbLogger;
use Illuminate\Support\Facades\Log;
use Laravel\Reverb\Contracts\Logger;
use Tests\TestCase;

uses(TestCase::class);

it('remplace le journal muet de Reverb', function (): void {
    expect(app(Logger::class))->toBeInstanceOf(ReverbLogger::class);
});

it('journalise le cycle de vie des connexions Redis sans balises de console', function (): void {
    Log::spy();

    (new ReverbLogger)->info('Disconnected from Redis', '<fg=red>subscriber</>');

    Log::shouldHaveReceived('info')->once()->with('Reverb: Disconnected from Redis', ['connection' => 'subscriber']);
});

it('journalise les erreurs', function (): void {
    Log::spy();

    (new ReverbLogger)->error('LOADING Dragonfly is loading the dataset in memory');

    Log::shouldHaveReceived('error')->once()->with('Reverb: LOADING Dragonfly is loading the dataset in memory');
});

it('ignore le détail des connexions et des messages WebSocket', function (): void {
    Log::spy();
    $logger = new ReverbLogger;

    $logger->info('Connection Established', '123.456');
    $logger->info('Pruning Stale Connections');
    $logger->message('{"event":"pusher:ping"}');
    $logger->line();

    Log::shouldNotHaveReceived('info');
});
