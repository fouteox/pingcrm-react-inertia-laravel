import { Head, router } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { EventLogCard, useEventLog } from '@/components/event-log';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Button } from '@/components/ui/button';
import { visitCallbacksAction } from '@/wayfinder/App/Http/Controllers/Feature/EventController';

const AVAILABLE_CALLBACKS = [
    { name: 'onBefore', description: 'Return false to cancel' },
    { name: 'onCancelToken', description: 'Receive cancel token' },
    { name: 'onStart', description: 'Request started' },
    { name: 'onProgress', description: 'Upload progress' },
    { name: 'onSuccess', description: '2xx response' },
    { name: 'onError', description: '422 validation errors' },
    { name: 'onHttpException', description: 'Non-Inertia responses' },
    { name: 'onNetworkError', description: 'Network failures' },
    { name: 'onCancel', description: 'Visit was cancelled' },
    { name: 'onFinish', description: 'Always runs last' },
];

export default function VisitCallbacks() {
    const { t } = useTranslation();
    const { entries, log, clear } = useEventLog();
    const cancelTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(cancelTimer.current), []);

    function triggerWithCallbacks() {
        router.post(
            visitCallbacksAction.url(),
            {},
            {
                preserveScroll: true,
                onBefore: () => {
                    log('onBefore', 'visit is about to start');
                },
                onStart: () => {
                    log('onStart', 'request started');
                },
                onProgress: (progress) => {
                    log('onProgress', `${progress?.percentage}%`);
                },
                onSuccess: () => {
                    log('onSuccess', 'response received');
                },
                onError: (errors) => {
                    log('onError', JSON.stringify(errors));
                },
                onFinish: () => {
                    log('onFinish', 'request completed');
                },
            },
        );
    }

    function triggerWithCancel() {
        router.post(
            visitCallbacksAction.url(),
            {},
            {
                preserveScroll: true,
                onBefore: () => {
                    log('onBefore', 'returning false, visit cancelled!');

                    return false;
                },
                onCancel: () => {
                    log('onCancel', 'visit was cancelled');
                },
            },
        );
    }

    function triggerWithCancelToken() {
        router.post(
            visitCallbacksAction.url(),
            {},
            {
                preserveScroll: true,
                onCancelToken: (cancelToken) => {
                    log('onCancelToken', 'received cancel token');
                    // Annulation différée de 50 ms, pour la démonstration.
                    cancelTimer.current = setTimeout(() => {
                        cancelToken.cancel();
                        log('manual cancel', 'called cancelToken.cancel()');
                    }, 50);
                },
                onCancel: () => {
                    log('onCancel', 'visit was cancelled via token');
                },
                onFinish: () => {
                    log('onFinish', 'finished after cancellation');
                },
            },
        );
    }

    return (
        <>
            <Head title={t('Visit Callbacks')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Visit Callbacks"
                    docs="advanced/events#event-callbacks"
                    controller="app/Http/Controllers/Feature/EventController.php"
                >
                    Per-visit event hooks passed as options to <code className="text-xs">router.visit()</code>,{' '}
                    <code className="text-xs">router.post()</code>, etc.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title="Trigger Callbacks" description="Each button demonstrates different visit callback behaviors.">
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" onClick={triggerWithCallbacks}>
                                    Full Lifecycle
                                </Button>
                                <Button variant="outline" size="sm" onClick={triggerWithCancel}>
                                    Cancel via onBefore
                                </Button>
                                <Button variant="outline" size="sm" onClick={triggerWithCancelToken}>
                                    Cancel via Token
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">Watch the event log to see the callback sequence.</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title="Available Callbacks" description="All per-visit event hooks.">
                        <div className="space-y-2 text-xs">
                            {AVAILABLE_CALLBACKS.map((callback) => (
                                <div key={callback.name} className="flex justify-between">
                                    <code>{callback.name}</code>
                                    <span className="text-muted-foreground">{callback.description}</span>
                                </div>
                            ))}
                        </div>
                    </FeatureCard>

                    <EventLogCard
                        entries={entries}
                        onClear={clear}
                        empty={<p className="text-xs text-muted-foreground">Click a button to see visit callbacks.</p>}
                    />

                    <FeatureCard infoCard className="lg:col-span-2" title="Code Example">
                        <CodeBlock
                            code={`
                                router.post('/endpoint', data, {
                                  onBefore: (visit) => confirm('Proceed?'),
                                  onStart: (visit) => console.log('Started'),
                                  onSuccess: (page) => console.log('Success!'),
                                  onError: (errors) => console.log(errors),
                                  onFinish: (visit) => console.log('Done'),
                                })
                            `}
                        />
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

VisitCallbacks.layout = () => ({
    breadcrumbs: [{ title: 'Events & Lifecycle' }, { title: 'Visit Callbacks' }],
});
