import { Head, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { CodeBlock } from '@/components/code-block';
import { EventLogCard, useEventLog } from '@/components/event-log';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function NetworkErrors() {
    const { t } = useTranslation();
    const { entries, log, clear } = useEventLog();
    const [interceptEnabled, setInterceptEnabled] = useState(false);

    useEffect(() => {
        if (!interceptEnabled) {
            return;
        }

        return router.on('networkError', (event) => {
            event.preventDefault();
            log('Intercepted network error, default behavior prevented');
            toast.warning('Network error intercepted. Default behavior was prevented.');
        });
    }, [interceptEnabled, log]);

    function toggleIntercept() {
        log(interceptEnabled ? 'Global networkError listener removed' : 'Global networkError listener registered');
        setInterceptEnabled(!interceptEnabled);
    }

    return (
        <>
            <Head title={t('Network Errors')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Network Errors"
                    docs="advanced/events#network-error"
                    controller="app/Http/Controllers/Feature/NetworkErrorController.php"
                >
                    Handle network failures with <code className="text-xs">onNetworkError</code> callback and{' '}
                    <code className="text-xs">router.on('networkError')</code>.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="When Network Errors Occur"
                        description="Network errors fire when a request fails due to connectivity issues or when page component resolution fails."
                    >
                        <div className="space-y-3">
                            <div className="space-y-2 rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                                <p>Common causes of network errors:</p>
                                <ul className="list-inside list-disc space-y-1">
                                    <li>No internet connection</li>
                                    <li>DNS resolution failure</li>
                                    <li>Server unreachable / timeout</li>
                                    <li>CORS errors</li>
                                    <li>Request aborted by browser</li>
                                </ul>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Network errors are different from HTTP exceptions. The server never responded at all.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Error Interception"
                        description={
                            <>
                                Toggle global <code className="text-xs">networkError</code> listener.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Button variant={interceptEnabled ? 'default' : 'outline'} size="sm" onClick={toggleIntercept}>
                                    {interceptEnabled ? 'Disable' : 'Enable'} Interception
                                </Button>
                                <Badge variant={interceptEnabled ? 'default' : 'secondary'}>{interceptEnabled ? 'Active' : 'Inactive'}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                When active, <code>event.preventDefault()</code> stops the default network error behavior.
                            </p>

                            <div className="rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                                <p>
                                    <strong>To test:</strong> Open DevTools → Network → set throttling to "Offline", then try navigating.
                                </p>
                            </div>
                        </div>
                    </FeatureCard>

                    <EventLogCard
                        entries={entries}
                        onClear={clear}
                        empty={<p className="text-xs text-muted-foreground">Enable interception and simulate an offline state to see events.</p>}
                    />

                    <FeatureCard infoCard className="lg:col-span-2" title="API Reference">
                        <div className="grid gap-3 sm:grid-cols-2">
                            <CodeBlock
                                title="Per-visit callback:"
                                code={`
                                    router.get('/url', {}, {
                                      onNetworkError: (error) => {
                                        // Return false to prevent default
                                        return false
                                      },
                                    })
                                `}
                            />
                            <CodeBlock
                                title="Global event:"
                                code={`
                                    router.on('networkError', (event) => {
                                      console.log(event.detail.error)
                                      event.preventDefault()
                                    })
                                `}
                            />
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

NetworkErrors.layout = () => ({
    breadcrumbs: [{ title: 'Error Handling' }, { title: 'Network Errors' }],
});
