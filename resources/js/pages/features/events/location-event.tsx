import { Head, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { EventLogCard, useEventLog } from '@/components/event-log';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Button } from '@/components/ui/button';
import { deployNewVersion } from '@/wayfinder/App/Http/Controllers/Feature/EventController';

export default function LocationEvent() {
    const { t } = useTranslation();
    const { entries, log, clear } = useEventLog();
    const [updateAvailable, setUpdateAvailable] = useState(false);

    useEffect(
        () =>
            router.on('location', (event) => {
                log(`location event (versionChange: ${event.detail.versionChange})`);

                if (event.detail.versionChange) {
                    // Une nouvelle version des assets existe. Plutôt que de laisser
                    // Inertia recharger la page d'office, on annule et on affiche un
                    // bandeau : l'utilisateur recharge quand il est prêt.
                    event.preventDefault();
                    setUpdateAvailable(true);
                }
            }),
        [log],
    );

    return (
        <>
            <Head title={t('Location Event')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                {updateAvailable && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
                        <span>A new version of this app is available. Reload to get the latest assets.</span>
                        <div className="flex gap-2">
                            <Button size="sm" onClick={() => window.location.reload()}>
                                Reload now
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => setUpdateAvailable(false)}>
                                Dismiss
                            </Button>
                        </div>
                    </div>
                )}

                <FeatureHeader
                    title="Location Event"
                    docs="advanced/events#the-location-event"
                    controller="app/Http/Controllers/Feature/EventController.php"
                >
                    The cancelable <code className="text-xs">location</code> event fires before Inertia forces a full-page visit. Cancel it to
                    intercept asset version changes with your own UI instead of a hard reload.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Simulate a Deployment"
                        description="The server reports a different asset version, triggering a 409 location visit."
                    >
                        <div className="space-y-4">
                            <Button size="sm" onClick={() => router.get(deployNewVersion.url())}>
                                Deploy new version
                            </Button>
                            <p className="text-xs text-muted-foreground">
                                The asset version usually changes on its own after a deploy, since Inertia derives it from your compiled assets. Here
                                we set it by hand with <code className="text-xs">Inertia::version('new-asset-version-hash')</code> to fake a deploy.
                                The stale version triggers a reload, which our listener cancels in favor of the banner above.
                            </p>

                            <CodeBlock
                                title="Server (EventController):"
                                code={`
                                    public function deployNewVersion(): RedirectResponse
                                    {
                                        Inertia::version('new-asset-version-hash');

                                        return back();
                                    }
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title="Intercepting the Event" description="Listen for location and preventDefault on a version change.">
                        <CodeBlock
                            code={`
                                router.on('location', (event) => {
                                  if (event.detail.versionChange) {
                                    event.preventDefault()
                                    showUpdateBanner()
                                  }
                                })
                            `}
                        />
                        <p className="mt-4 text-xs text-muted-foreground">
                            <code className="text-xs">versionChange</code> is <code className="text-xs">true</code> for asset version mismatches and{' '}
                            <code className="text-xs">false</code> for explicit <code className="text-xs">Inertia::location()</code> redirects.
                            Background requests (<code className="text-xs">router.reload()</code>, polling) no longer force a reload on version
                            change; new assets are picked up on the next user-initiated visit.
                        </p>
                    </FeatureCard>

                    <EventLogCard
                        entries={entries}
                        onClear={clear}
                        description={
                            <>
                                <code className="text-xs">location</code> events captured on this page.
                            </>
                        }
                        empty={<p className="text-xs text-muted-foreground">Deploy a new version to see the event fire.</p>}
                    />
                </div>
            </div>
        </>
    );
}

LocationEvent.layout = () => ({
    breadcrumbs: [{ title: 'Events & Lifecycle' }, { title: 'Location Event' }],
});
