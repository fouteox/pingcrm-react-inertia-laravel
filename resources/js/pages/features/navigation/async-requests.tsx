import { Head, router } from '@inertiajs/react';
import { useRef, useState } from 'react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { cn } from '@/lib/utils';
import { asyncRequests, asyncSlow } from '@/wayfinder/App/Http/Controllers/Feature/NavigationController';
import fr from './async-requests.fr';

type AsyncRequestsPageProps = {
    timestamp: string;
};

type LogEntry = {
    id: number;
    text: string;
};

export default function AsyncRequests({ timestamp }: AsyncRequestsPageProps) {
    const { t } = usePageTranslation(fr);

    const [eventLog, setEventLog] = useState<LogEntry[]>([]);
    const lastEntryId = useRef(0);
    const requestCounter = useRef(0);
    const cancelToken = useRef<{ cancel: () => void } | null>(null);

    function log(message: string) {
        const entry = { id: ++lastEntryId.current, text: `${new Date().toLocaleTimeString()} - ${message}` };

        setEventLog((entries) => [entry, ...entries].slice(0, 20));
    }

    function sendSyncRequest() {
        const id = ++requestCounter.current;
        log(t('[#{{id}}] Sending SYNC request...', { id }));

        router.visit(asyncRequests(), {
            preserveScroll: true,
            preserveState: true,
            onStart: () => log(t('[#{{id}}] Started', { id })),
            onSuccess: () => log(t('[#{{id}}] Completed', { id })),
            onCancel: () => log(t('[#{{id}}] Cancelled (replaced by newer request)', { id })),
        });
    }

    function sendAsyncRequest() {
        const id = ++requestCounter.current;
        log(t('[#{{id}}] Sending ASYNC request...', { id }));

        router.visit(asyncRequests(), {
            async: true,
            preserveScroll: true,
            preserveState: true,
            onStart: () => log(t('[#{{id}}] Started (async)', { id })),
            onSuccess: () => log(t('[#{{id}}] Completed (async)', { id })),
        });
    }

    function sendCancellable() {
        const id = ++requestCounter.current;
        log(t('[#{{id}}] Sending cancellable request (2s delay)...', { id }));

        router.get(
            asyncSlow(),
            { delay: 2 },
            {
                preserveScroll: true,
                preserveState: true,
                onCancelToken: (token) => {
                    cancelToken.current = token;
                },
                onStart: () => log(t('[#{{id}}] Started (cancellable)', { id })),
                onSuccess: () => {
                    log(t('[#{{id}}] Completed', { id }));
                    cancelToken.current = null;
                },
                onCancel: () => {
                    log(t('[#{{id}}] Cancelled by user', { id }));
                    cancelToken.current = null;
                },
            },
        );
    }

    function cancelRequest() {
        if (cancelToken.current) {
            cancelToken.current.cancel();
        } else {
            log(t('No active cancellable request'));
        }
    }

    function clearLog() {
        setEventLog([]);
        requestCounter.current = 0;
    }

    return (
        <>
            <Head title={t('Async Requests')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Async Requests"
                    docs="the-basics/manual-visits"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    {t('Request queuing behavior. Sync (default) vs async concurrent requests.')}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('Synchronous (Default)')}
                        description={t('Each new request cancels any in-flight request. Click rapidly to see cancellation.')}
                    >
                        <div className="space-y-3">
                            <Button onClick={sendSyncRequest}>{t('Send Sync Request')}</Button>
                            <p className="text-xs text-muted-foreground">{t('Click multiple times quickly. Previous requests get cancelled.')}</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Async (Concurrent)')}
                        description={
                            <Rich
                                text="With <code>async: true</code>, requests run concurrently without cancelling each other."
                                components={{ code: <code className="rounded bg-muted px-1 py-0.5 text-xs" /> }}
                            />
                        }
                    >
                        <div className="space-y-3">
                            <Button onClick={sendAsyncRequest}>{t('Send Async Request')}</Button>
                            <p className="text-xs text-muted-foreground">{t('Click multiple times. All requests complete independently.')}</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Cancel Token')}
                        description={
                            <Rich
                                text="Use <code>onCancelToken</code> to manually cancel a specific request."
                                components={{ code: <code className="rounded bg-muted px-1 py-0.5 text-xs" /> }}
                            />
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex gap-2">
                                <Button onClick={sendCancellable}>{t('Send Slow Request (2s)')}</Button>
                                <Button variant="destructive" onClick={cancelRequest}>
                                    {t('Cancel')}
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">{t('Start a slow request, then cancel it before it completes.')}</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('Server Response')}>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">{t('Timestamp:')}</span>
                            <Badge variant="outline">{timestamp}</Badge>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        className="lg:col-span-2"
                        title={t('Request Log')}
                        headerAction={
                            <Button variant="ghost" size="sm" onClick={clearLog}>
                                {t('Clear')}
                            </Button>
                        }
                    >
                        {eventLog.length > 0 ? (
                            <div className="max-h-64 space-y-1 overflow-y-auto">
                                {eventLog.map((entry) => (
                                    <div
                                        key={entry.id}
                                        className={cn(
                                            'rounded bg-muted px-2 py-1 font-mono text-xs',
                                            entry.text.includes(t('Cancelled')) && 'text-red-600 dark:text-red-400',
                                            entry.text.includes(t('Completed')) && 'text-green-600 dark:text-green-400',
                                        )}
                                    >
                                        {entry.text}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-muted-foreground">{t('Click buttons above to see request flow.')}</p>
                        )}
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

AsyncRequests.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'Async Requests' }],
});
