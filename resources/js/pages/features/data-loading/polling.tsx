import { Head, usePoll } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type PollingPageProps = {
    currentTime: string;
    randomNumber: number;
    contactCount: number;
};

type PollMode = 'overlap' | 'cancel' | 'rest';

type PollBackground = 'throttle' | 'pause' | 'continue';

const modes: { value: PollMode; label: string; description: string }[] = [
    {
        value: 'overlap',
        label: 'overlap',
        description: 'Default. Requests fire every interval, may stack up.',
    },
    {
        value: 'cancel',
        label: 'cancel',
        description: 'Aborts the in-flight request before starting the next.',
    },
    {
        value: 'rest',
        label: 'rest',
        description: 'Waits the interval after each response. No overlap.',
    },
];

const backgrounds: { value: PollBackground; description: string }[] = [
    {
        value: 'throttle',
        description: 'Default. Polls at 10% of the rate while hidden.',
    },
    {
        value: 'pause',
        description: 'Stops while hidden and resumes when you come back.',
    },
    {
        value: 'continue',
        description: 'Keeps polling at the full rate.',
    },
];

/**
 * Un poll par valeur de `background`, avec son propre compteur de requêtes.
 * Un hook ne s'appelle pas dans une boucle : la page l'appelle une fois par valeur.
 */
function useBackgroundPoll(background: PollBackground) {
    const [requests, setRequests] = useState({ total: 0, hidden: 0 });

    const { start, stop, polling } = usePoll(
        1000,
        {
            only: ['currentTime'],
            onStart: () => {
                const hidden = document.hidden;

                setRequests((current) => ({
                    total: current.total + 1,
                    hidden: current.hidden + (hidden ? 1 : 0),
                }));
            },
        },
        { autoStart: false, background },
    );

    return { start, stop, polling, requests, resetRequests: () => setRequests({ total: 0, hidden: 0 }) };
}

export default function Polling({ currentTime, randomNumber, contactCount }: PollingPageProps) {
    const { t } = useTranslation();

    const [pollMode, setPollMode] = useState<PollMode>('overlap');
    const [pollCount, setPollCount] = useState(0);
    const [inFlight, setInFlight] = useState(0);

    const requestOptions = {
        onStart: () => setInFlight((count) => count + 1),
        onFinish: () => {
            setInFlight((count) => Math.max(0, count - 1));
            setPollCount((count) => count + 1);
        },
    };

    const overlapPoll = usePoll(2000, requestOptions, { autoStart: false, mode: 'overlap' });
    const cancelPoll = usePoll(2000, requestOptions, { autoStart: false, mode: 'cancel' });
    const restPoll = usePoll(2000, requestOptions, { autoStart: false, mode: 'rest' });

    const polls: Record<PollMode, ReturnType<typeof usePoll>> = {
        overlap: overlapPoll,
        cancel: cancelPoll,
        rest: restPoll,
    };

    const isPolling = polls[pollMode].polling;

    function stopAll() {
        for (const poll of Object.values(polls)) {
            poll.stop();
        }
    }

    function togglePolling() {
        if (isPolling) {
            stopAll();
        } else {
            polls[pollMode].start();
        }
    }

    function setMode(mode: PollMode) {
        if (pollMode === mode) {
            return;
        }

        if (isPolling) {
            stopAll();
            polls[mode].start();
        }

        setPollMode(mode);
    }

    const throttlePoll = useBackgroundPoll('throttle');
    const pausePoll = useBackgroundPoll('pause');
    const continuePoll = useBackgroundPoll('continue');

    const backgroundPolls: Record<PollBackground, ReturnType<typeof useBackgroundPoll>> = {
        throttle: throttlePoll,
        pause: pausePoll,
        continue: continuePoll,
    };

    const isBackgroundPolling = throttlePoll.polling;

    function toggleBackgroundPolling() {
        for (const poll of Object.values(backgroundPolls)) {
            if (isBackgroundPolling) {
                poll.stop();
            } else {
                poll.resetRequests();
                poll.start();
            }
        }
    }

    return (
        <>
            <Head title={t('Polling')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Polling" docs="data-props/polling" controller="app/Http/Controllers/Feature/DataLoadingController.php">
                    Periodic data refreshing with <code className="text-xs">usePoll()</code>. The <code className="text-xs">mode</code> option
                    controls how concurrent requests are handled when responses take longer than the interval.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title="Polling Controls" description="Server sleeps 500-3000ms per request so you can see the modes diverge.">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Button onClick={togglePolling} variant={isPolling ? 'destructive' : 'default'}>
                                    {isPolling ? 'Stop Polling' : 'Start Polling'}
                                </Button>
                                <Badge variant={isPolling ? 'default' : 'secondary'}>{isPolling ? 'Active' : 'Stopped'}</Badge>
                            </div>

                            <div className="space-y-2">
                                <p className="flex items-center gap-2 text-sm font-medium">
                                    Mode
                                    <span className="shrink-0 rounded bg-indigo-500/10 px-2 py-1 text-[10px] leading-none font-semibold text-indigo-500">
                                        v3.2
                                    </span>
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {modes.map((mode) => (
                                        <Button
                                            key={mode.value}
                                            size="sm"
                                            variant={pollMode === mode.value ? 'default' : 'outline'}
                                            onClick={() => setMode(mode.value)}
                                        >
                                            {mode.label}
                                        </Button>
                                    ))}
                                </div>
                                <p className="text-xs text-muted-foreground">{modes.find((mode) => mode.value === pollMode)?.description}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-3 text-sm">
                                <div>
                                    Poll count: <strong className="tabular-nums">{pollCount}</strong>
                                </div>
                                <div>
                                    In flight: <strong className="tabular-nums">{inFlight}</strong>
                                </div>
                            </div>

                            <div className="rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                                <p>
                                    <strong>Tip:</strong> With <code>overlap</code> and a slow server, watch <em>In flight</em> climb past 1.{' '}
                                    <code>cancel</code> keeps it at 1 by aborting, <code>rest</code> keeps it at 1 by waiting the interval after each
                                    response.
                                </p>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title="Live Data" description="These values refresh from the server on each poll cycle.">
                        <div className="space-y-4">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Server Time</span>
                                    <Badge variant="outline" className="font-mono text-xs">
                                        {currentTime}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Random Number</span>
                                    <Badge variant="secondary" className="tabular-nums">
                                        {randomNumber}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Contact Count</span>
                                    <Badge variant="secondary" className="tabular-nums">
                                        {contactCount}
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        className="lg:col-span-2"
                        title="Background Tabs"
                        badge="v3.9"
                        description={
                            <>
                                The <code className="text-xs">background</code> option controls polling while the tab is hidden. Start all three,
                                switch to another tab for a few seconds, then come back.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Button onClick={toggleBackgroundPolling} variant={isBackgroundPolling ? 'destructive' : 'default'}>
                                    {isBackgroundPolling ? 'Stop Background Polls' : 'Start Background Polls'}
                                </Button>
                                <span className="text-xs text-muted-foreground">Each poll runs every second.</span>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-3">
                                {backgrounds.map((background) => (
                                    <div key={background.value} className="space-y-1 rounded-lg border border-black/5 p-3 dark:border-white/5">
                                        <code className="text-sm font-semibold">{background.value}</code>
                                        <p className="text-xs text-muted-foreground">{background.description}</p>
                                        <p className="pt-1 text-sm">
                                            Total:{' '}
                                            <strong className="tabular-nums" data-test={`total-${background.value}`}>
                                                {backgroundPolls[background.value].requests.total}
                                            </strong>{' '}
                                            · While hidden:{' '}
                                            <strong className="tabular-nums" data-test={`hidden-${background.value}`}>
                                                {backgroundPolls[background.value].requests.hidden}
                                            </strong>
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

Polling.layout = () => ({
    breadcrumbs: [{ title: 'Data Loading' }, { title: 'Polling' }],
});
