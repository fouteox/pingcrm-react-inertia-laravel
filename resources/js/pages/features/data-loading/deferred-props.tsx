import { Deferred, Head, router } from '@inertiajs/react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { cn } from '@/lib/utils';
import fr from './deferred-props.fr';

type DeferredPropsPageProps = {
    quickStat: string;
    slowStats?: {
        totalContacts: number;
        totalFavorites: number;
    };
    heavyData?: Array<{ id: number; name: string }>;
    flakyReport?: { value: number };
};

function StatsSkeleton({ widths }: { widths: string[] }) {
    return (
        <div className="space-y-3">
            {widths.map((width) => (
                <div key={width} className={cn('h-4 animate-pulse rounded bg-muted', width)} />
            ))}
        </div>
    );
}

// Largeurs fixes : des valeurs aléatoires différeraient entre le rendu serveur et l'hydratation.
const HEAVY_SKELETON_WIDTHS = [92, 68, 84, 61, 77];

export default function DeferredProps({ quickStat, slowStats, heavyData, flakyReport }: DeferredPropsPageProps) {
    const { t } = usePageTranslation(fr);

    return (
        <>
            <Head title={t('Deferred Props')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Deferred Props"
                    docs="data-props/deferred-props"
                    controller="app/Http/Controllers/Feature/DataLoadingController.php"
                >
                    {t('Lazy-loaded props with skeleton fallbacks. Expensive data loads after the initial page render.')}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-3">
                    <FeatureCard title={t('Instant Prop')} description={t('Loaded immediately with the page response.')}>
                        <Badge>{quickStat}</Badge>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Deferred Stats')}
                        description={<Rich text="<code>Inertia::defer()</code>. Default group, ~800ms delay." />}
                    >
                        <Deferred data="slowStats" fallback={<StatsSkeleton widths={['w-3/4', 'w-1/2']} />}>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">{t('Total Contacts')}</span>
                                    <Badge variant="secondary">{slowStats?.totalContacts}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">{t('Total Favorites')}</span>
                                    <Badge variant="secondary">{slowStats?.totalFavorites}</Badge>
                                </div>
                            </div>
                        </Deferred>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Heavy Data')}
                        description={<Rich text="<code>Inertia::defer(fn, 'heavy')</code>. Named group, ~1.5s delay." />}
                    >
                        <Deferred
                            data="heavyData"
                            fallback={
                                <div className="space-y-2">
                                    {HEAVY_SKELETON_WIDTHS.map((width) => (
                                        <div key={width} className="h-4 animate-pulse rounded bg-muted" style={{ width: `${width}%` }} />
                                    ))}
                                </div>
                            }
                        >
                            <div className="space-y-1.5">
                                {heavyData?.map((contact) => (
                                    <div key={contact.id} className="flex items-center justify-between rounded bg-muted/50 px-2 py-1 text-sm">
                                        <span>{contact.name}</span>
                                        <Badge variant="outline" className="text-xs">
                                            #{contact.id}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </Deferred>
                    </FeatureCard>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('Reloading Slot')}
                        description={
                            <Rich text="The <code>reloading</code> render prop lets you show stale data with a visual indicator while refreshing." />
                        }
                        headerAction={
                            <Button variant="outline" onClick={() => router.reload({ only: ['slowStats'] })}>
                                {t('Reload Stats')}
                            </Button>
                        }
                    >
                        <Deferred data="slowStats" fallback={<StatsSkeleton widths={['w-3/4', 'w-1/2']} />}>
                            {({ reloading }) => (
                                <div className={cn('space-y-2', reloading && 'opacity-50 transition-opacity')}>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm">
                                            {t('Total Contacts:')} <strong>{slowStats?.totalContacts}</strong>
                                        </span>
                                        {reloading && (
                                            <Badge variant="secondary" className="text-xs">
                                                {t('Refreshing...')}
                                            </Badge>
                                        )}
                                    </div>
                                    <div className="text-sm">
                                        {t('Total Favorites:')} <strong>{slowStats?.totalFavorites}</strong>
                                    </div>
                                </div>
                            )}
                        </Deferred>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Rescued Deferred Prop')}
                        badge="v3.1"
                        description={
                            <Rich text="<code>Inertia::defer(fn, rescue: true)</code>. When the closure throws, the prop is marked rescued and the <code>rescue</code> prop renders instead of the fallback. Retry sends an <code>X-Force-Success</code> header so the server returns data instead of throwing." />
                        }
                    >
                        <Deferred
                            data="flakyReport"
                            fallback={<StatsSkeleton widths={['w-2/3', 'w-1/3']} />}
                            rescue={({ reloading }) => (
                                <div
                                    className={cn(
                                        'space-y-3 rounded border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive',
                                        reloading && 'opacity-50 transition-opacity',
                                    )}
                                >
                                    <div>
                                        <div className="font-medium">{t('Failed to load report')}</div>
                                        <div className="text-xs opacity-80">{t('Server threw during deferred resolution.')}</div>
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        disabled={reloading}
                                        onClick={() =>
                                            router.reload({
                                                only: ['flakyReport'],
                                                headers: { 'X-Force-Success': '1' },
                                            })
                                        }
                                    >
                                        {reloading ? t('Retrying...') : t('Retry')}
                                    </Button>
                                </div>
                            )}
                        >
                            <div className="rounded border border-emerald-500/30 bg-emerald-500/5 p-3 text-sm">
                                <div className="font-medium text-emerald-700 dark:text-emerald-400">{t('Report loaded')}</div>
                                <div className="text-xs">
                                    {t('Value:')} <strong>{flakyReport?.value}</strong>
                                </div>
                            </div>
                        </Deferred>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

DeferredProps.layout = () => ({
    breadcrumbs: [{ title: 'Data Loading' }, { title: 'Deferred Props' }],
});
