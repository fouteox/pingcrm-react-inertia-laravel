import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { dashboard } from '@/wayfinder/routes';
import contacts from '@/wayfinder/routes/contacts';
import organizations from '@/wayfinder/routes/organizations';

const LINK_CLASS_NAME =
    'inline-flex items-center rounded-md border border-black/10 bg-background px-4 py-2 text-sm font-medium hover:bg-accent dark:border-white/10';

export default function LinkPrefetch() {
    const { t } = useTranslation();

    return (
        <>
            <Head title={t('Link Prefetch')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Link Prefetch"
                    docs="data-props/prefetching#link-prefetching"
                    controller="app/Http/Controllers/Feature/PrefetchingController.php"
                >
                    Automatic prefetching on mount, hover, and click. Open DevTools Network tab to observe prefetch requests.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Hover Prefetch (default)"
                        description={
                            <>
                                <code className="text-xs">prefetch</code>. Prefetches after 75ms hover delay.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <Link href={contacts.index()} prefetch className={LINK_CLASS_NAME}>
                                Contacts
                            </Link>
                            <p className="text-xs text-muted-foreground">
                                Hover over the link and watch the Network tab. Data loads before you click.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Click Prefetch"
                        description={
                            <>
                                <code className="text-xs">prefetch="click"</code>. Prefetches on mousedown, loads by the time click fires.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <Link href={organizations.index()} prefetch="click" className={LINK_CLASS_NAME}>
                                Organizations
                            </Link>
                            <p className="text-xs text-muted-foreground">Data starts loading on mousedown. The page loads almost instantly.</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Mount Prefetch"
                        description={
                            <>
                                <code className="text-xs">prefetch="mount"</code>. Prefetches immediately when the component mounts.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <Link href={contacts.create()} prefetch="mount" className={LINK_CLASS_NAME}>
                                Create Contact
                            </Link>
                            <p className="text-xs text-muted-foreground">This link's page data was prefetched as soon as this page loaded.</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Cache Duration"
                        description={
                            <>
                                <code className="text-xs">cacheFor="10s"</code>. Controls how long prefetched data stays cached.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <Link href={dashboard()} prefetch cacheFor="10s" className={LINK_CLASS_NAME}>
                                Dashboard (10s cache)
                            </Link>
                            <p className="text-xs text-muted-foreground">
                                Hover to prefetch, then hover again after 10 seconds to see a new request in the Network tab. Default cache duration
                                is 30 seconds.
                            </p>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

LinkPrefetch.layout = () => ({
    breadcrumbs: [{ title: 'Prefetching' }, { title: 'Link Prefetch' }],
});
