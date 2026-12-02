import { Head, router } from '@inertiajs/react';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { asyncRequests, asyncSlow } from '@/wayfinder/App/Http/Controllers/Feature/NavigationController';

type AsyncRequestsPageProps = {
    timestamp: string;
};

type LogEntry = {
    id: number;
    text: string;
};

export default function AsyncRequests({ timestamp }: AsyncRequestsPageProps) {
    const { t } = useTranslation();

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
        log(`[#${id}] Sending SYNC request...`);

        router.visit(asyncRequests(), {
            preserveScroll: true,
            preserveState: true,
            onStart: () => log(`[#${id}] Started`),
            onSuccess: () => log(`[#${id}] Completed`),
            onCancel: () => log(`[#${id}] Cancelled (replaced by newer request)`),
        });
    }

    function sendAsyncRequest() {
        const id = ++requestCounter.current;
        log(`[#${id}] Sending ASYNC request...`);

        router.visit(asyncRequests(), {
            async: true,
            preserveScroll: true,
            preserveState: true,
            onStart: () => log(`[#${id}] Started (async)`),
            onSuccess: () => log(`[#${id}] Completed (async)`),
        });
    }

    function sendCancellable() {
        const id = ++requestCounter.current;
        log(`[#${id}] Sending cancellable request (2s delay)...`);

        router.get(
            asyncSlow(),
            { delay: 2 },
            {
                preserveScroll: true,
                preserveState: true,
                onCancelToken: (token) => {
                    cancelToken.current = token;
                },
                onStart: () => log(`[#${id}] Started (cancellable)`),
                onSuccess: () => {
                    log(`[#${id}] Completed`);
                    cancelToken.current = null;
                },
                onCancel: () => {
                    log(`[#${id}] Cancelled by user`);
                    cancelToken.current = null;
                },
            },
        );
    }

    function cancelRequest() {
        if (cancelToken.current) {
            cancelToken.current.cancel();
        } else {
            log('No active cancellable request');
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
                    Request queuing behavior. Sync (default) vs async concurrent requests.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Synchronous (Default)"
                        description="Each new request cancels any in-flight request. Click rapidly to see cancellation."
                    >
                        <div className="space-y-3">
                            <Button onClick={sendSyncRequest}>Send Sync Request</Button>
                            <p className="text-xs text-muted-foreground">Click multiple times quickly. Previous requests get cancelled.</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Async (Concurrent)"
                        description={
                            <>
                                With <code className="rounded bg-muted px-1 py-0.5 text-xs">async: true</code>, requests run concurrently without
                                cancelling each other.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <Button onClick={sendAsyncRequest}>Send Async Request</Button>
                            <p className="text-xs text-muted-foreground">Click multiple times. All requests complete independently.</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Cancel Token"
                        description={
                            <>
                                Use <code className="rounded bg-muted px-1 py-0.5 text-xs">onCancelToken</code> to manually cancel a specific request.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex gap-2">
                                <Button onClick={sendCancellable}>Send Slow Request (2s)</Button>
                                <Button variant="destructive" onClick={cancelRequest}>
                                    Cancel
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">Start a slow request, then cancel it before it completes.</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title="Server Response">
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Timestamp:</span>
                            <Badge variant="outline">{timestamp}</Badge>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        className="lg:col-span-2"
                        title="Request Log"
                        headerAction={
                            <Button variant="ghost" size="sm" onClick={clearLog}>
                                Clear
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
                                            entry.text.includes('Cancelled') && 'text-red-600 dark:text-red-400',
                                            entry.text.includes('Completed') && 'text-green-600 dark:text-green-400',
                                        )}
                                    >
                                        {entry.text}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-muted-foreground">Click buttons above to see request flow.</p>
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
