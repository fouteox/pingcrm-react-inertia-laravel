import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import contacts from '@/wayfinder/routes/contacts';

export default function StaleWhileRevalidate() {
    const { t } = useTranslation();

    return (
        <>
            <Head title={t('Stale While Revalidate')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Stale While Revalidate"
                    docs="data-props/prefetching#stale-while-revalidate"
                    controller="app/Http/Controllers/Feature/PrefetchingController.php"
                >
                    SWR caching strategy. Serve stale data instantly while revalidating in the background.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="SWR Link"
                        description={
                            <>
                                <code className="text-xs">{"cacheFor={['10s', '20s']}"}</code>. Prefetched on mount. 10s fresh, then stale for up to
                                20s.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <Link
                                href={contacts.index()}
                                prefetch="mount"
                                cacheFor={['10s', '20s']}
                                className="inline-flex items-center rounded-md border border-black/10 bg-background px-4 py-2 text-sm font-medium hover:bg-accent dark:border-white/10"
                            >
                                Contacts (10s/20s SWR)
                            </Link>
                            <p className="text-xs text-muted-foreground">
                                Prefetched on mount. Within 10s, clicking navigates instantly from cache. Between 10-20s, stale data is served
                                immediately and the page updates with fresh data. After 20s, the cache is gone.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="How SWR Works"
                        description={
                            <>
                                Pass a tuple to <code className="text-xs">cacheFor</code>: <code className="text-xs">[freshPeriod, stalePeriod]</code>
                                .
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <div className="rounded-md bg-muted p-4 text-sm">
                                <ol className="list-inside list-decimal space-y-2">
                                    <li>
                                        <strong>Fresh period</strong>: cached data is returned immediately, no request made.
                                    </li>
                                    <li>
                                        <strong>Stale period</strong>: stale cached data is served instantly for immediate navigation. The page
                                        updates with fresh data from the server response.
                                    </li>
                                    <li>
                                        <strong>Expired</strong>: cache is gone, a full server request happens.
                                    </li>
                                </ol>
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

StaleWhileRevalidate.layout = () => ({
    breadcrumbs: [{ title: 'Prefetching' }, { title: 'Stale While Revalidate' }],
});
