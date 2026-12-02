import { Head, usePoll } from '@inertiajs/react';
import { useState } from 'react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import fr from './polling.fr';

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
    const { t } = usePageTranslation(fr);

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
    const pollModeDescription = modes.find((mode) => mode.value === pollMode)?.description;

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
                    <Rich text="Periodic data refreshing with <code>usePoll()</code>. The <code>mode</code> option controls how concurrent requests are handled when responses take longer than the interval." />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('Polling Controls')}
                        description={t('Server sleeps 500-3000ms per request so you can see the modes diverge.')}
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Button onClick={togglePolling} variant={isPolling ? 'destructive' : 'default'}>
                                    {isPolling ? t('Stop Polling') : t('Start Polling')}
                                </Button>
                                <Badge variant={isPolling ? 'default' : 'secondary'}>{isPolling ? t('Active') : t('Stopped')}</Badge>
                            </div>

                            <div className="space-y-2">
                                <p className="flex items-center gap-2 text-sm font-medium">
                                    {t('Mode')}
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
                                <p className="text-xs text-muted-foreground">{pollModeDescription && t(pollModeDescription)}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-3 text-sm">
                                <div>
                                    {t('Poll count:')} <strong className="tabular-nums">{pollCount}</strong>
                                </div>
                                <div>
                                    {t('In flight:')} <strong className="tabular-nums">{inFlight}</strong>
                                </div>
                            </div>

                            <div className="rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                                <p>
                                    <Rich
                                        text="<strong>Tip:</strong> With <plain>overlap</plain> and a slow server, watch <em>In flight</em> climb past 1. <plain>cancel</plain> keeps it at 1 by aborting, <plain>rest</plain> keeps it at 1 by waiting the interval after each response."
                                        components={{ plain: <code />, em: <em /> }}
                                    />
                                </p>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('Live Data')} description={t('These values refresh from the server on each poll cycle.')}>
                        <div className="space-y-4">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">{t('Server Time')}</span>
                                    <Badge variant="outline" className="font-mono text-xs">
                                        {currentTime}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">{t('Random Number')}</span>
                                    <Badge variant="secondary" className="tabular-nums">
                                        {randomNumber}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">{t('Contact Count')}</span>
                                    <Badge variant="secondary" className="tabular-nums">
                                        {contactCount}
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        className="lg:col-span-2"
                        title={t('Background Tabs')}
                        badge="v3.9"
                        description={
                            <Rich text="The <code>background</code> option controls polling while the tab is hidden. Start all three, switch to another tab for a few seconds, then come back." />
                        }
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Button onClick={toggleBackgroundPolling} variant={isBackgroundPolling ? 'destructive' : 'default'}>
                                    {isBackgroundPolling ? t('Stop Background Polls') : t('Start Background Polls')}
                                </Button>
                                <span className="text-xs text-muted-foreground">{t('Each poll runs every second.')}</span>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-3">
                                {backgrounds.map((background) => (
                                    <div key={background.value} className="space-y-1 rounded-lg border border-black/5 p-3 dark:border-white/5">
                                        <code className="text-sm font-semibold">{background.value}</code>
                                        <p className="text-xs text-muted-foreground">{t(background.description)}</p>
                                        <p className="pt-1 text-sm">
                                            {t('Total:')}{' '}
                                            <strong className="tabular-nums" data-test={`total-${background.value}`}>
                                                {backgroundPolls[background.value].requests.total}
                                            </strong>{' '}
                                            · {t('While hidden:')}{' '}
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
