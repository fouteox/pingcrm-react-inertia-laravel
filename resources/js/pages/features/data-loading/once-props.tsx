import { Head, Link, router } from '@inertiajs/react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { onceProps } from '@/wayfinder/App/Http/Controllers/Feature/DataLoadingController';
import fr from './once-props.fr';

type OncePropsPageProps = {
    page: number;
    staticData?: {
        generatedAt: string;
        randomId: number;
    };
    freshData?: {
        generatedAt: string;
        value: number;
    };
    expiringData?: {
        generatedAt: string;
        value: number;
    };
    aliasedData?: {
        generatedAt: string;
        value: number;
    };
    dynamicData: {
        timestamp: string;
        randomNumber: number;
    };
};

export default function OnceProps({ page, staticData, freshData, expiringData, aliasedData, dynamicData }: OncePropsPageProps) {
    const { t } = usePageTranslation(fr);
    const otherPage = page === 1 ? 2 : 1;

    return (
        <>
            <Head title={t('Once Props')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Once Props" docs="data-props/once-props" controller="app/Http/Controllers/Feature/DataLoadingController.php">
                    {t(
                        'Props that resolve once and are remembered by the client. Navigate between pages to see the once prop persist while dynamic props change.',
                    )}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        infoCard
                        className="lg:col-span-2"
                        title={t('Navigate Between Pages')}
                        headerAction={<Badge variant="secondary">{t('Page {{page}}', { page })}</Badge>}
                        description={t(
                            'Both pages return the same once props. Navigate between them to see once props remembered while dynamic props update. The server skips the callback entirely on subsequent visits.',
                        )}
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button variant={page === 1 ? 'default' : 'outline'} nativeButton={false} render={<Link href={onceProps(1)} />}>
                                    {t('Page {{page}}', { page: 1 })}
                                </Button>
                                <Button variant={page === 2 ? 'default' : 'outline'} nativeButton={false} render={<Link href={onceProps(2)} />}>
                                    {t('Page {{page}}', { page: 2 })}
                                </Button>
                                <Button variant="outline" onClick={() => router.reload({ only: ['staticData', 'expiringData'] })}>
                                    {t('Force Refresh Once Prop')}
                                </Button>
                            </div>

                            <div className="rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                                <ul className="list-inside list-disc space-y-1">
                                    <li>
                                        <Rich
                                            text="Navigate to Page {{page}} and back. The <strong>once prop</strong> keeps its original timestamp, the <strong>dynamic prop</strong> updates."
                                            values={{ page: otherPage }}
                                        />
                                    </li>
                                    <li>
                                        <Rich
                                            text="<strong>Force Refresh</strong> uses <plain>router.reload({ only: ['staticData', 'expiringData'] })</plain> to explicitly re-resolve once props."
                                            components={{ plain: <code /> }}
                                        />
                                    </li>
                                    <li>
                                        <Rich text="<strong>.fresh()</strong> re-evaluates on every visit. <strong>.until(5s)</strong> remembers for 5 seconds." />
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Once Prop')}
                        description={
                            <Rich text={'<code>Inertia::once(fn () =&gt; ...)</code>. Resolved on first load, remembered across navigations.'} />
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Generated At')}</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {staticData?.generatedAt}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Random ID')}</span>
                                <Badge variant="secondary">{staticData?.randomId}</Badge>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard title={t('Dynamic Prop')} description={t('Regular prop, re-evaluated on every visit.')}>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Timestamp')}</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {dynamicData.timestamp}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Random Number')}</span>
                                <Badge variant="secondary">{dynamicData.randomNumber}</Badge>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title=".fresh()"
                        description={<Rich text={'<code>Inertia::once(...)-&gt;fresh()</code>. Forces re-evaluation on every visit.'} />}
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Generated At')}</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {freshData?.generatedAt ?? t('N/A')}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Value')}</span>
                                <Badge variant="secondary">{freshData?.value ?? t('N/A')}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text="Changes on every visit because <plain>.fresh()</plain> forces re-resolution."
                                    components={{ plain: <code /> }}
                                />
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title=".until(5s)"
                        description={
                            <Rich
                                text={
                                    '<code>Inertia::once(...)-&gt;until(now()-&gt;addSeconds(5))</code>. Remembered for 5 seconds, then re-evaluated on the next visit.'
                                }
                            />
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Generated At')}</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {expiringData?.generatedAt ?? t('N/A')}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Value')}</span>
                                <Badge variant="secondary">{expiringData?.value ?? t('N/A')}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {t('Cached for 5 seconds. After expiry, the next visit re-evaluates the callback.')}
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title=".as('key')"
                        description={
                            <Rich text={"<code>Inertia::once(...)-&gt;as('shared-once-key')</code>. Custom storage key for cross-page sharing."} />
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Generated At')}</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {aliasedData?.generatedAt ?? t('N/A')}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Value')}</span>
                                <Badge variant="secondary">{aliasedData?.value ?? t('N/A')}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {t('Multiple pages can share cached data under the same custom key, even if their prop names differ.')}
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('Fluent API')}>
                        <div className="space-y-3 text-xs">
                            <CodeBlock
                                code={`
                                    // Basic once prop
                                    Inertia::once(fn () => ...);

                                    // Always re-evaluate
                                    Inertia::once(fn () => ...)->fresh();

                                    // Expire after 5s
                                    Inertia::once(fn () => ...)->until(now()->addSeconds(5));

                                    // Custom cache key
                                    Inertia::once(fn () => ...)->as('key');

                                    // Shared once prop
                                    Inertia::shareOnce('key', value);
                                `}
                            />
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

OnceProps.layout = () => ({
    breadcrumbs: [{ title: 'Data Loading' }, { title: 'Once Props' }],
});
