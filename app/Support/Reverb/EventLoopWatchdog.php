<?php

declare(strict_types=1);

namespace App\Support\Reverb;

use Closure;
use Illuminate\Support\Facades\Log;
use React\EventLoop\LoopInterface;
use React\EventLoop\StreamSelectLoop;
use ReflectionFunction;

/**
 * Deux fois, un Reverb a tourné des heures sur un cœur plein après une bascule
 * de Valkey, sans journal ni sonde en échec (gitops#698). La cause n'a pas été
 * reproduite. Le garde mesure le CPU du processus à chaque période : quand il
 * reste au-dessus du seuil pendant le nombre de périodes voulu, il journalise
 * ce que faisait le processus (pile, flux et minuteurs de la boucle), puis
 * demande l'arrêt pour que Kubernetes redémarre le conteneur.
 *
 * Il tourne sur SIGALRM et non sur un minuteur de la boucle : un minuteur ne
 * passerait plus si la boucle restait coincée dans un seul rappel.
 */
final class EventLoopWatchdog
{
    private ?float $lastCpuSeconds = null;

    private ?float $lastWallSeconds = null;

    private int $hotPeriods = 0;

    /**
     * @param  Closure(): LoopInterface  $loop
     * @param  Closure(): float  $cpuSeconds
     * @param  Closure(): float  $wallSeconds
     */
    public function __construct(
        private readonly Closure $loop,
        private readonly float $cpuThreshold,
        private readonly int $periodsBeforeExit,
        private readonly Closure $cpuSeconds,
        private readonly Closure $wallSeconds,
    ) {}

    /**
     * @param  Closure(): LoopInterface  $loop
     */
    public static function forCurrentProcess(Closure $loop, float $cpuThreshold, int $periodsBeforeExit): self
    {
        return new self(
            $loop,
            $cpuThreshold,
            $periodsBeforeExit,
            static function (): float {
                $usage = getrusage();

                if ($usage === false) {
                    return 0.0;
                }

                return $usage['ru_utime.tv_sec'] + $usage['ru_utime.tv_usec'] / 1e6
                    + $usage['ru_stime.tv_sec'] + $usage['ru_stime.tv_usec'] / 1e6;
            },
            static fn (): float => hrtime(true) / 1e9,
        );
    }

    /**
     * Arme le garde. Symfony active déjà les signaux asynchrones pour
     * reverb:start, qui intercepte SIGTERM ; les activer ici ne coûte rien.
     */
    public function install(int $intervalSeconds): void
    {
        pcntl_async_signals(true);
        pcntl_signal(SIGALRM, function () use ($intervalSeconds): void {
            if ($this->check()) {
                exit(1);
            }

            pcntl_alarm($intervalSeconds);
        });

        $this->check();
        pcntl_alarm($intervalSeconds);
    }

    /**
     * Mesure la période écoulée. Renvoie vrai quand le processus doit
     * s'arrêter, après avoir journalisé son état.
     */
    public function check(): bool
    {
        $cpu = ($this->cpuSeconds)();
        $wall = ($this->wallSeconds)();

        if ($this->lastCpuSeconds !== null && $this->lastWallSeconds !== null && $wall > $this->lastWallSeconds) {
            $load = ($cpu - $this->lastCpuSeconds) / ($wall - $this->lastWallSeconds);
            $this->hotPeriods = $load > $this->cpuThreshold ? $this->hotPeriods + 1 : 0;
        }

        $this->lastCpuSeconds = $cpu;
        $this->lastWallSeconds = $wall;

        if ($this->hotPeriods < $this->periodsBeforeExit) {
            return false;
        }

        Log::critical('Reverb: CPU saturé, arrêt du processus pour redémarrage', [
            'cpu_threshold' => $this->cpuThreshold,
            'hot_periods' => $this->hotPeriods,
            'backtrace' => $this->backtrace(),
            'loop' => $this->describeLoop(($this->loop)()),
        ]);

        return true;
    }

    /**
     * @return list<string>
     */
    private function backtrace(): array
    {
        return array_map(
            static fn (array $frame): string => ($frame['class'] ?? '').($frame['type'] ?? '').$frame['function']
                .(isset($frame['file']) ? ' '.$frame['file'].':'.($frame['line'] ?? 0) : ''),
            debug_backtrace(DEBUG_BACKTRACE_IGNORE_ARGS),
        );
    }

    /**
     * La boucle de ReactPHP n'expose pas ses flux : on les lit dans ses
     * propriétés privées, seulement pour ce relevé.
     *
     * @return array<string, mixed>
     */
    private function describeLoop(LoopInterface $loop): array
    {
        if (! $loop instanceof StreamSelectLoop) {
            return ['class' => $loop::class];
        }

        $state = (fn (): array => [
            'read' => $this->readStreams,
            'read_listeners' => $this->readListeners,
            'write' => $this->writeStreams,
            'write_listeners' => $this->writeListeners,
            'timers' => $this->timers,
            'future_ticks' => $this->futureTickQueue,
        ])->call($loop);

        return [
            'class' => $loop::class,
            'read_streams' => $this->describeStreams($state['read'], $state['read_listeners']),
            'write_streams' => $this->describeStreams($state['write'], $state['write_listeners']),
            'timers' => (fn (): int => count($this->timers))->call($state['timers']),
            'future_ticks' => (fn (): int => $this->queue->count())->call($state['future_ticks']),
        ];
    }

    /**
     * @param  array<int, mixed>  $streams
     * @param  array<int, callable>  $listeners
     * @return list<array<string, mixed>>
     */
    private function describeStreams(array $streams, array $listeners): array
    {
        $described = [];

        foreach ($streams as $key => $stream) {
            $isOpen = is_resource($stream);
            $meta = $isOpen ? stream_get_meta_data($stream) : [];

            $described[] = [
                'id' => $key,
                'open' => $isOpen,
                'type' => $meta['stream_type'] ?? get_debug_type($stream),
                'eof' => $meta['eof'] ?? null,
                'local' => $isOpen ? (stream_socket_get_name($stream, false) ?: null) : null,
                'remote' => $isOpen ? (stream_socket_get_name($stream, true) ?: null) : null,
                'listener' => isset($listeners[$key]) ? $this->describeListener($listeners[$key]) : null,
            ];
        }

        return $described;
    }

    private function describeListener(callable $listener): string
    {
        $function = new ReflectionFunction(Closure::fromCallable($listener));
        $scope = $function->getClosureScopeClass()?->getName();

        return ($scope !== null ? $scope.' ' : '').$function->getFileName().':'.$function->getStartLine();
    }
}
