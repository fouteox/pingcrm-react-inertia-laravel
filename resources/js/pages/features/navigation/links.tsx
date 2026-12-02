import { Head, Link, router, usePage } from '@inertiajs/react';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { links, linksAction } from '@/wayfinder/App/Http/Controllers/Feature/NavigationController';

type LinksPageProps = {
    timestamp: string;
};

type RouterMethod = 'get' | 'post' | 'put' | 'patch' | 'delete' | 'query';

type LogEntry = {
    id: number;
    text: string;
};

const PRIMARY_LINK_BUTTON = 'inline-flex items-center rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground hover:bg-primary/90';

export default function Links({ timestamp }: LinksPageProps) {
    const { t } = useTranslation();
    const { queryMethod } = usePage().props;

    const [eventLog, setEventLog] = useState<LogEntry[]>([]);
    const lastEntryId = useRef(0);

    function log(message: string) {
        const entry = { id: ++lastEntryId.current, text: `${new Date().toLocaleTimeString()} - ${message}` };

        setEventLog((entries) => [entry, ...entries].slice(0, 10));
    }

    function manualVisit(method: RouterMethod) {
        const data = { demo: true };
        const options = {
            preserveScroll: true,
            onSuccess: () => log(`router.${method}() completed`),
        };

        switch (method) {
            case 'get':
                router.get(links(), data, options);
                break;
            case 'query':
                router.query(links.query(), data, options);
                break;
            case 'delete':
                router.delete(linksAction.delete(), options);
                break;
            default:
                router[method](linksAction[method](), data, options);
        }
    }

    return (
        <>
            <Head title={t('Links & Methods')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Links & Methods" docs="the-basics/links" controller="app/Http/Controllers/Feature/NavigationController.php">
                    The &lt;Link&gt; component and programmatic router visits.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard infoCard className="lg:col-span-2" title="Server Response">
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Server timestamp:</span>
                            <Badge variant="outline">{timestamp}</Badge>
                        </div>
                    </FeatureCard>

                    <FeatureCard title="<Link> Component" description="Client-side navigation that avoids full page reloads.">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">GET Link (default)</h4>
                                <Link href={links()} className="text-sm text-primary underline underline-offset-2">
                                    Reload this page via &lt;Link&gt;
                                </Link>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">POST as button</h4>
                                <Link href={linksAction.post()} as="button" preserveScroll className={PRIMARY_LINK_BUTTON}>
                                    POST Request
                                </Link>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">PUT as button</h4>
                                <Link href={linksAction.put()} as="button" preserveScroll className={PRIMARY_LINK_BUTTON}>
                                    PUT Request
                                </Link>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">DELETE as button</h4>
                                <Link
                                    href={linksAction.delete()}
                                    as="button"
                                    preserveScroll
                                    className="inline-flex items-center rounded-md bg-destructive px-3 py-1.5 text-sm text-white hover:bg-destructive/90"
                                >
                                    DELETE Request
                                </Link>
                            </div>

                            {queryMethod && (
                                <div className="space-y-2">
                                    <h4 className="flex items-center gap-2 text-sm font-semibold">
                                        QUERY as button
                                        <span className="shrink-0 rounded bg-indigo-500/10 px-2 py-1 text-[10px] leading-none font-semibold text-indigo-500">
                                            v3.10
                                        </span>
                                    </h4>
                                    <Link
                                        href={links.query()}
                                        as="button"
                                        data={{ search: 'Inertia' }}
                                        preserveScroll
                                        className={PRIMARY_LINK_BUTTON}
                                    >
                                        QUERY Request
                                    </Link>
                                </div>
                            )}

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">Link with data</h4>
                                <Link
                                    href={linksAction.post()}
                                    as="button"
                                    data={{ name: 'Inertia' }}
                                    preserveScroll
                                    className="inline-flex items-center rounded-md border border-black/10 bg-background px-3 py-1.5 text-sm hover:bg-accent dark:border-white/10"
                                >
                                    POST with payload
                                </Link>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">Link with custom headers</h4>
                                <Link
                                    href={links()}
                                    headers={{ 'X-Custom-Header': 'demo' }}
                                    className="text-sm text-primary underline underline-offset-2"
                                >
                                    GET with custom header
                                </Link>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard title="Programmatic Visits" description="Navigate using router.get(), router.post(), etc.">
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button variant="outline" size="sm" onClick={() => manualVisit('get')}>
                                    router.get()
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => manualVisit('post')}>
                                    router.post()
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => manualVisit('put')}>
                                    router.put()
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => manualVisit('patch')}>
                                    router.patch()
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => manualVisit('delete')}>
                                    router.delete()
                                </Button>
                                {queryMethod && (
                                    <Button variant="outline" size="sm" onClick={() => manualVisit('query')}>
                                        router.query()
                                    </Button>
                                )}
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">router.reload()</h4>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.reload({ onSuccess: () => log('router.reload() completed') })}
                                >
                                    Reload current page
                                </Button>
                            </div>

                            <div className="mt-4 rounded-md border border-black/10 p-3 dark:border-white/10">
                                <div className="mb-2 flex items-center justify-between">
                                    <h4 className="text-sm font-semibold">Event Log</h4>
                                    <Button variant="ghost" size="sm" onClick={() => setEventLog([])}>
                                        Clear
                                    </Button>
                                </div>
                                {eventLog.length > 0 ? (
                                    <div className="space-y-1">
                                        {eventLog.map((entry) => (
                                            <div key={entry.id} className="rounded bg-muted px-2 py-1 font-mono text-xs">
                                                {entry.text}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-xs text-muted-foreground">Click a button to see events.</p>
                                )}
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

Links.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'Links & Methods' }],
});
