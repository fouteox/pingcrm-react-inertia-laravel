import { Head, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { CodeBlock } from '@/components/code-block';
import { EventLogCard, useEventLog } from '@/components/event-log';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import fr from './network-errors.fr';

export default function NetworkErrors() {
    const { t } = usePageTranslation(fr);
    const { entries, log, clear } = useEventLog();
    const [interceptEnabled, setInterceptEnabled] = useState(false);

    useEffect(() => {
        if (!interceptEnabled) {
            return;
        }

        return router.on('networkError', (event) => {
            event.preventDefault();
            log(t('Intercepted network error, default behavior prevented'));
            toast.warning(t('Network error intercepted. Default behavior was prevented.'));
        });
    }, [interceptEnabled, log, t]);

    function toggleIntercept() {
        log(interceptEnabled ? t('Global networkError listener removed') : t('Global networkError listener registered'));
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
                    <Rich text="Handle network failures with <code>onNetworkError</code> callback and <code>router.on('networkError')</code>." />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('When Network Errors Occur')}
                        description={t(
                            'Network errors fire when a request fails due to connectivity issues or when page component resolution fails.',
                        )}
                    >
                        <div className="space-y-3">
                            <div className="space-y-2 rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                                <p>{t('Common causes of network errors:')}</p>
                                <ul className="list-inside list-disc space-y-1">
                                    <li>{t('No internet connection')}</li>
                                    <li>{t('DNS resolution failure')}</li>
                                    <li>{t('Server unreachable / timeout')}</li>
                                    <li>{t('CORS errors')}</li>
                                    <li>{t('Request aborted by browser')}</li>
                                </ul>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {t('Network errors are different from HTTP exceptions. The server never responded at all.')}
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard title={t('Error Interception')} description={<Rich text="Toggle global <code>networkError</code> listener." />}>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Button variant={interceptEnabled ? 'default' : 'outline'} size="sm" onClick={toggleIntercept}>
                                    {interceptEnabled ? t('Disable Interception') : t('Enable Interception')}
                                </Button>
                                <Badge variant={interceptEnabled ? 'default' : 'secondary'}>{interceptEnabled ? t('Active') : t('Inactive')}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text="When active, <plain>event.preventDefault()</plain> stops the default network error behavior."
                                    components={{ plain: <code /> }}
                                />
                            </p>

                            <div className="rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                                <p>
                                    <Rich
                                        text={'<strong>To test:</strong> Open DevTools → Network → set throttling to "Offline", then try navigating.'}
                                    />
                                </p>
                            </div>
                        </div>
                    </FeatureCard>

                    <EventLogCard
                        entries={entries}
                        onClear={clear}
                        empty={
                            <p className="text-xs text-muted-foreground">{t('Enable interception and simulate an offline state to see events.')}</p>
                        }
                    />

                    <FeatureCard infoCard className="lg:col-span-2" title={t('API Reference')}>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <CodeBlock
                                title={t('Per-visit callback:')}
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
                                title={t('Global event:')}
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
