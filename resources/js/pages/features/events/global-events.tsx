import { Head, Link, router } from '@inertiajs/react';
import { useLayoutEffect } from 'react';
import { CodeBlock } from '@/components/code-block';
import { createEventLog, EventLogCard, useEventLog } from '@/components/event-log';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { globalEvents, globalEventsAction, visitCallbacks } from '@/wayfinder/App/Http/Controllers/Feature/EventController';
import fr from './global-events.fr';

// Au niveau du module : la page est remontée à chaque visite sans preserveState
// et à chaque navigation dans l'historique, et le journal doit y survivre.
const globalEventLog = createEventLog();

const AVAILABLE_EVENTS = [
    'before',
    'start',
    'progress',
    'success',
    'error',
    'finish',
    'navigate',
    'flash',
    'httpException',
    'networkError',
    'prefetching',
    'prefetched',
];

const OUTLINE_LINK =
    'inline-flex items-center rounded-md border border-black/10 bg-background px-3 py-1.5 text-sm hover:bg-accent dark:border-white/10';

export default function GlobalEvents() {
    const { t } = usePageTranslation(fr);
    const { entries, log, clear } = useEventLog(globalEventLog);

    // Effet de layout plutôt que useEffect : l'événement navigate initial part
    // dans une microtâche juste après le premier rendu, alors que les effets
    // passifs de l'hydratation peuvent n'arriver qu'à la tâche suivante.
    useLayoutEffect(() => {
        const removers = [
            router.on('before', (event) => {
                log('before', event.detail.visit.url.toString());
            }),
            router.on('start', (event) => {
                log('start', event.detail.visit.url.toString());
            }),
            router.on('progress', (event) => {
                log('progress', `${event.detail.progress?.percentage}%`);
            }),
            router.on('success', (event) => {
                log('success', event.detail.page.url);
            }),
            router.on('error', (event) => {
                log('error', JSON.stringify(event.detail.errors));
            }),
            router.on('finish', () => {
                log('finish');
            }),
            router.on('navigate', (event) => {
                const { type, cached } = event.detail;

                log(`navigate (${type}${cached ? ', cached' : ''})`, event.detail.page.url);
            }),
            router.on('flash', (event) => {
                log('flash', JSON.stringify(event.detail.flash));
            }),
        ];

        return () => {
            for (const remove of removers) {
                remove();
            }
        };
    }, [log]);

    return (
        <>
            <Head title={t('Global Events')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Global Events"
                    docs="advanced/events#registering-listeners"
                    controller="app/Http/Controllers/Feature/EventController.php"
                >
                    <Rich text="Router event system with <code>router.on()</code>. Fires on every Inertia request." />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title={t('Trigger Events')} description={t('Perform actions and watch the event log update in real time.')}>
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" onClick={() => router.reload()}>
                                    {t('Reload Page')}
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.post(globalEventsAction.url(), {}, { preserveScroll: true })}
                                >
                                    {t('POST Action')}
                                </Button>
                                <Link href={globalEvents.url({ query: { step: 2 } })} className={OUTLINE_LINK}>
                                    {t('Visit With Query')}
                                </Link>
                                <Link href={visitCallbacks.url()} className={OUTLINE_LINK}>
                                    {t('Navigate Away')}
                                </Link>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {t(
                                    'Each action triggers a sequence of events: before → start → success/error → finish → navigate. The progress event only fires during file uploads.',
                                )}
                            </p>
                            <p className="flex items-start gap-2 text-xs text-muted-foreground">
                                <span className="shrink-0 rounded bg-indigo-500/10 px-2 py-1 text-[10px] leading-none font-semibold text-indigo-500">
                                    v3.9
                                </span>
                                <span>
                                    <Rich
                                        text="The navigate event's <plain>detail.type</plain> tells you how the page was reached: <plain>initial</plain> on page load, <plain>visit</plain> for visits that add a history entry, and <plain>history</plain> for back and forward."
                                        components={{ plain: <code /> }}
                                    />
                                </span>
                            </p>

                            <CodeBlock
                                title={t('Cleanup:')}
                                code={`
                                    useEffect(() => {
                                      const remove = router.on('before', (e) => {
                                        console.log(e.detail.visit.url)
                                      })

                                      // On unmount: deregister the listener
                                      return remove
                                    }, [])
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('Available Events')} description={t('All events fired by the Inertia router.')}>
                        <div className="grid grid-cols-2 gap-2">
                            {AVAILABLE_EVENTS.map((name) => (
                                <Badge key={name} variant="outline" className="justify-center">
                                    {name}
                                </Badge>
                            ))}
                        </div>
                    </FeatureCard>

                    <EventLogCard
                        entries={entries}
                        onClear={clear}
                        description={<Rich text="Events captured by <code>router.on()</code> listeners registered on this page." />}
                        empty={<p className="text-xs text-muted-foreground">{t('Trigger an action to see events.')}</p>}
                    />
                </div>
            </div>
        </>
    );
}

GlobalEvents.layout = () => ({
    breadcrumbs: [{ title: 'Events & Lifecycle' }, { title: 'Global Events' }],
});
