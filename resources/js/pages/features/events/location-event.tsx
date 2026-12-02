import { Head, router } from '@inertiajs/react';
import { useEffect, useEffectEvent, useState } from 'react';
import { CodeBlock } from '@/components/code-block';
import { EventLogCard, useEventLog } from '@/components/event-log';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { deployNewVersion } from '@/wayfinder/App/Http/Controllers/Feature/EventController';
import fr from './location-event.fr';

export default function LocationEvent() {
    const { t } = usePageTranslation(fr);
    const { entries, log, clear } = useEventLog();
    const [updateAvailable, setUpdateAvailable] = useState(false);

    // `t` change d'identité à chaque rendu : passer par un événement d'effet
    // évite de reposer l'écouteur, l'effet garde `log` pour seule dépendance.
    const describeLocationEvent = useEffectEvent((versionChange: boolean) =>
        t('location event (versionChange: {{versionChange}})', { versionChange: String(versionChange) }),
    );

    useEffect(
        () =>
            router.on('location', (event) => {
                log(describeLocationEvent(event.detail.versionChange));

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
                        <span>{t('A new version of this app is available. Reload to get the latest assets.')}</span>
                        <div className="flex gap-2">
                            <Button size="sm" onClick={() => window.location.reload()}>
                                {t('Reload now')}
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => setUpdateAvailable(false)}>
                                {t('Dismiss')}
                            </Button>
                        </div>
                    </div>
                )}

                <FeatureHeader
                    title="Location Event"
                    docs="advanced/events#the-location-event"
                    controller="app/Http/Controllers/Feature/EventController.php"
                >
                    <Rich text="The cancelable <code>location</code> event fires before Inertia forces a full-page visit. Cancel it to intercept asset version changes with your own UI instead of a hard reload." />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('Simulate a Deployment')}
                        description={t('The server reports a different asset version, triggering a 409 location visit.')}
                    >
                        <div className="space-y-4">
                            <Button size="sm" onClick={() => router.get(deployNewVersion.url())}>
                                {t('Deploy new version')}
                            </Button>
                            <p className="text-xs text-muted-foreground">
                                <Rich text="The asset version usually changes on its own after a deploy, since Inertia derives it from your compiled assets. Here we set it by hand with <code>Inertia::version('new-asset-version-hash')</code> to fake a deploy. The stale version triggers a reload, which our listener cancels in favor of the banner above." />
                            </p>

                            <CodeBlock
                                title={t('Server (EventController):')}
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

                    <FeatureCard
                        infoCard
                        title={t('Intercepting the Event')}
                        description={t('Listen for location and preventDefault on a version change.')}
                    >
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
                            <Rich text="<code>versionChange</code> is <code>true</code> for asset version mismatches and <code>false</code> for explicit <code>Inertia::location()</code> redirects. Background requests (<code>router.reload()</code>, polling) no longer force a reload on version change; new assets are picked up on the next user-initiated visit." />
                        </p>
                    </FeatureCard>

                    <EventLogCard
                        entries={entries}
                        onClear={clear}
                        description={<Rich text="<code>location</code> events captured on this page." />}
                        empty={<p className="text-xs text-muted-foreground">{t('Deploy a new version to see the event fire.')}</p>}
                    />
                </div>
            </div>
        </>
    );
}

LocationEvent.layout = () => ({
    breadcrumbs: [{ title: 'Events & Lifecycle' }, { title: 'Location Event' }],
});
