<?php

declare(strict_types=1);

use App\Support\Reverb\EventLoopWatchdog;
use Illuminate\Support\Facades\Log;
use React\EventLoop\StreamSelectLoop;
use Tests\TestCase;

uses(TestCase::class);

/**
 * Un garde dont chaque mesure avance d'une seconde d'horloge et de la part de
 * CPU donnée.
 *
 * @param  list<float>  $loads
 */
function watchdogFor(StreamSelectLoop $loop, array $loads, int $periodsBeforeExit = 3): EventLoopWatchdog
{
    $cpu = 0.0;
    $wall = 0.0;
    $loads = [0.0, ...$loads];

    return new EventLoopWatchdog(
        static fn (): StreamSelectLoop => $loop,
        0.8,
        $periodsBeforeExit,
        static function () use (&$cpu, &$loads): float {
            return $cpu += array_shift($loads) ?? 0.0;
        },
        static function () use (&$wall): float {
            return $wall += 1.0;
        },
    );
}

it('ne demande pas l’arrêt tant que le CPU reste sous le seuil', function (): void {
    Log::spy();
    $watchdog = watchdogFor(new StreamSelectLoop, [0.01, 0.9, 0.9, 0.01, 0.9, 0.9]);

    $decisions = array_map(fn (): bool => $watchdog->check(), range(1, 7));

    expect($decisions)->not->toContain(true);
    Log::shouldNotHaveReceived('critical');
});

it('relève l’état de la boucle puis demande l’arrêt après les périodes saturées', function (): void {
    Log::spy();
    $loop = new StreamSelectLoop;
    [$local, $remote] = stream_socket_pair(STREAM_PF_UNIX, STREAM_SOCK_STREAM, STREAM_IPPROTO_IP);
    $loop->addReadStream($local, static function (): void {});
    $loop->addWriteStream($remote, static function (): void {});
    $loop->addPeriodicTimer(5, static function (): void {});
    $loop->futureTick(static function (): void {});
    $watchdog = watchdogFor($loop, [1.0, 1.0, 1.0]);

    $decisions = array_map(fn (): bool => $watchdog->check(), range(1, 4));

    expect($decisions)->toBe([false, false, false, true]);
    Log::shouldHaveReceived('critical')->once()->withArgs(function (string $message, array $context): bool {
        expect($context['hot_periods'])->toBe(3)
            ->and($context['backtrace'])->not->toBeEmpty()
            ->and($context['loop']['timers'])->toBe(1)
            ->and($context['loop']['future_ticks'])->toBe(1)
            ->and($context['loop']['read_streams'])->toHaveCount(1)
            ->and($context['loop']['read_streams'][0]['open'])->toBeTrue()
            ->and($context['loop']['read_streams'][0]['listener'])->toContain('EventLoopWatchdogTest.php')
            ->and($context['loop']['write_streams'])->toHaveCount(1);

        return true;
    });
});

it('signale un flux fermé resté dans la boucle', function (): void {
    Log::spy();
    $loop = new StreamSelectLoop;
    $stream = fopen('php://memory', 'r');
    $loop->addReadStream($stream, static function (): void {});
    fclose($stream);
    $watchdog = watchdogFor($loop, [1.0], periodsBeforeExit: 1);

    $watchdog->check();

    expect($watchdog->check())->toBeTrue();
    Log::shouldHaveReceived('critical')->withArgs(
        fn (string $message, array $context): bool => $context['loop']['read_streams'][0]['open'] === false,
    );
});
