import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/wayfinder/routes';
import contacts from '@/wayfinder/routes/contacts';
import organizations from '@/wayfinder/routes/organizations';

const TAGGED_LINK_CLASS_NAME =
    'inline-flex items-center gap-1.5 rounded-md border border-black/10 bg-background px-3 py-1.5 text-sm hover:bg-accent dark:border-white/10';

export default function CacheManagement() {
    const { t } = useTranslation();

    return (
        <>
            <Head title={t('Cache Management')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Cache Management"
                    docs="data-props/prefetching#cache-invalidation"
                    controller="app/Http/Controllers/Feature/PrefetchingController.php"
                >
                    Tag-based cache system with targeted invalidation.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Cache Tags"
                        description={
                            <>
                                Tag prefetched data with <code className="text-xs">cacheTags</code> for targeted invalidation.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">Tagged Links</h4>
                                <div className="flex flex-wrap gap-2">
                                    <Link href={contacts.index()} prefetch cacheTags="crm" className={TAGGED_LINK_CLASS_NAME}>
                                        Contacts
                                        <Badge variant="outline" className="text-xs">
                                            crm
                                        </Badge>
                                    </Link>
                                    <Link href={organizations.index()} prefetch cacheTags={['crm', 'orgs']} className={TAGGED_LINK_CLASS_NAME}>
                                        Organizations
                                        <Badge variant="outline" className="text-xs">
                                            crm, orgs
                                        </Badge>
                                    </Link>
                                    <Link href={dashboard()} prefetch cacheTags="dashboard" className={TAGGED_LINK_CLASS_NAME}>
                                        Dashboard
                                        <Badge variant="outline" className="text-xs">
                                            dashboard
                                        </Badge>
                                    </Link>
                                </div>
                                <p className="text-xs text-muted-foreground">Hover to prefetch, then use the invalidation buttons to flush by tag.</p>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard title="Invalidation" description="Flush cached data by tag or flush all.">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">Flush by Tag</h4>
                                <div className="flex flex-wrap gap-2">
                                    <Button variant="outline" size="sm" onClick={() => router.flushByCacheTags('crm')}>
                                        Flush "crm"
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => router.flushByCacheTags('orgs')}>
                                        Flush "orgs"
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => router.flushByCacheTags('dashboard')}>
                                        Flush "dashboard"
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">Flush All</h4>
                                <Button variant="destructive" size="sm" onClick={() => router.flushAll()}>
                                    Flush All Cache
                                </Button>
                            </div>

                            <div className="rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                                <p>
                                    <strong>Tip:</strong> Forms can auto-invalidate cache on submission with{' '}
                                    <code>{"invalidateCacheTags={['tag']}"}</code>.
                                </p>
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

CacheManagement.layout = () => ({
    breadcrumbs: [{ title: 'Prefetching' }, { title: 'Cache Management' }],
});
