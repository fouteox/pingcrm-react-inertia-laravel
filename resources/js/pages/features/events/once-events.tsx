import { Head, router } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { EventLogCard, useEventLog } from '@/components/event-log';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { onceEventsAction } from '@/wayfinder/App/Http/Controllers/Feature/EventController';

export default function OnceEvents() {
    const { t } = useTranslation();
    const { entries, log, clear } = useEventLog();
    const pendingRemovers = useRef<{ on: VoidFunction[]; once: VoidFunction[] }>({ on: [], once: [] });

    // Un écouteur once qui n'a pas encore servi survivrait à la page quittée
    // par l'historique, qui ne déclenche pas « before » : on le retire aussi.
    useEffect(() => {
        const removers = pendingRemovers.current;

        return () => {
            for (const remove of [...removers.on.splice(0), ...removers.once.splice(0)]) {
                remove();
            }
        };
    }, []);

    function registerOnceBefore() {
        log('Registered router.once("before") confirm listener');
        pendingRemovers.current.once.push(
            router.once('before', (event) => {
                const url = event.detail.visit.url.toString();
                log(`once(before) fired for ${url}`);

                return window.confirm(`Allow visit to ${url}?`);
            }),
        );
    }

    function registerOnceSuccess() {
        log('Registered router.once("success") listener');
        pendingRemovers.current.once.push(
            router.once('success', () => {
                log('once(success) fired');
            }),
        );
    }

    function compareWithOn() {
        log('Registered router.on("before") confirm listener');
        pendingRemovers.current.on.push(
            router.on('before', (event) => {
                const url = event.detail.visit.url.toString();
                log(`on(before) fired for ${url}`);

                return window.confirm(`Allow visit to ${url}?`);
            }),
        );
    }

    function clearOnListeners() {
        for (const remove of pendingRemovers.current.on.splice(0)) {
            remove();
        }

        log('Cleared all router.on listeners');
    }

    function fireAction() {
        router.post(onceEventsAction.url(), {}, { preserveScroll: true });
    }

    return (
        <>
            <Head title={t('Inertia.once')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Inertia.once"
                    docs="advanced/events#registering-listeners"
                    controller="app/Http/Controllers/Feature/EventController.php"
                >
                    Listen to a router event exactly once with <code className="text-xs">router.once()</code>. Listener auto-removes after the first
                    invocation.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Register once listeners"
                        badge="v3.2"
                        description="Register a listener, then trigger a visit. once(before) returns confirm() to gate the visit, then auto-removes."
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" data-test="register-once-before" onClick={registerOnceBefore}>
                                    once('before')
                                </Button>
                                <Button size="sm" data-test="register-once-success" onClick={registerOnceSuccess}>
                                    once('success')
                                </Button>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" variant="secondary" onClick={() => router.reload()}>
                                    Reload page
                                </Button>
                                <Button size="sm" variant="secondary" onClick={fireAction}>
                                    POST action
                                </Button>
                            </div>

                            <CodeBlock
                                title="Inertia.once"
                                code={`
                                    router.once('before', (event) => {
                                      return confirm('Allow visit to ' + event.detail.visit.url + '?')
                                    })

                                    // Equivalent to the self-removing pattern:
                                    const remove = router.on('before', (event) => {
                                      remove()
                                      return confirm('...')
                                    })
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Compare with router.on"
                        description="A plain router.on listener keeps firing until removed. Register it, then trigger multiple visits to contrast with once()."
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" onClick={compareWithOn}>
                                    Register on('before')
                                </Button>
                                <Button size="sm" variant="destructive" onClick={clearOnListeners}>
                                    Clear on listeners
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Fire several reloads after registering. <code>on(before)</code> prompts every visit until cleared.{' '}
                                <code>once(before)</code> prompts the next visit, then auto-removes.
                            </p>
                        </div>
                    </FeatureCard>

                    <EventLogCard entries={entries} onClear={clear} empty={<Badge variant="outline">No events yet</Badge>} />
                </div>
            </div>
        </>
    );
}

OnceEvents.layout = () => ({
    breadcrumbs: [{ title: 'Events & Lifecycle' }, { title: 'Inertia.once' }],
});
