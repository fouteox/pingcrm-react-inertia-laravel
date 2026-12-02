import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { onceProps } from '@/wayfinder/App/Http/Controllers/Feature/DataLoadingController';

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
    const { t } = useTranslation();
    const otherPage = page === 1 ? 2 : 1;

    return (
        <>
            <Head title={t('Once Props')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Once Props" docs="data-props/once-props" controller="app/Http/Controllers/Feature/DataLoadingController.php">
                    Props that resolve once and are remembered by the client. Navigate between pages to see the once prop persist while dynamic props
                    change.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        infoCard
                        className="lg:col-span-2"
                        title="Navigate Between Pages"
                        headerAction={<Badge variant="secondary">Page {page}</Badge>}
                        description="Both pages return the same once props. Navigate between them to see once props remembered while dynamic props update. The server skips the callback entirely on subsequent visits."
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button variant={page === 1 ? 'default' : 'outline'} nativeButton={false} render={<Link href={onceProps(1)} />}>
                                    Page 1
                                </Button>
                                <Button variant={page === 2 ? 'default' : 'outline'} nativeButton={false} render={<Link href={onceProps(2)} />}>
                                    Page 2
                                </Button>
                                <Button variant="outline" onClick={() => router.reload({ only: ['staticData', 'expiringData'] })}>
                                    Force Refresh Once Prop
                                </Button>
                            </div>

                            <div className="rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                                <ul className="list-inside list-disc space-y-1">
                                    <li>
                                        Navigate to Page {otherPage} and back. The <strong>once prop</strong> keeps its original timestamp, the{' '}
                                        <strong>dynamic prop</strong> updates.
                                    </li>
                                    <li>
                                        <strong>Force Refresh</strong> uses <code>{"router.reload({ only: ['staticData', 'expiringData'] })"}</code>{' '}
                                        to explicitly re-resolve once props.
                                    </li>
                                    <li>
                                        <strong>.fresh()</strong> re-evaluates on every visit. <strong>.until(5s)</strong> remembers for 5 seconds.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Once Prop"
                        description={
                            <>
                                <code className="text-xs">{'Inertia::once(fn () => ...)'}</code>. Resolved on first load, remembered across
                                navigations.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Generated At</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {staticData?.generatedAt}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Random ID</span>
                                <Badge variant="secondary">{staticData?.randomId}</Badge>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard title="Dynamic Prop" description="Regular prop, re-evaluated on every visit.">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Timestamp</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {dynamicData.timestamp}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Random Number</span>
                                <Badge variant="secondary">{dynamicData.randomNumber}</Badge>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title=".fresh()"
                        description={
                            <>
                                <code className="text-xs">{'Inertia::once(...)->fresh()'}</code>. Forces re-evaluation on every visit.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Generated At</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {freshData?.generatedAt ?? 'N/A'}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Value</span>
                                <Badge variant="secondary">{freshData?.value ?? 'N/A'}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Changes on every visit because <code>.fresh()</code> forces re-resolution.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title=".until(5s)"
                        description={
                            <>
                                <code className="text-xs">{'Inertia::once(...)->until(now()->addSeconds(5))'}</code>. Remembered for 5 seconds, then
                                re-evaluated on the next visit.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Generated At</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {expiringData?.generatedAt ?? 'N/A'}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Value</span>
                                <Badge variant="secondary">{expiringData?.value ?? 'N/A'}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Cached for 5 seconds. After expiry, the next visit re-evaluates the callback.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title=".as('key')"
                        description={
                            <>
                                <code className="text-xs">{"Inertia::once(...)->as('shared-once-key')"}</code>. Custom storage key for cross-page
                                sharing.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Generated At</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {aliasedData?.generatedAt ?? 'N/A'}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Value</span>
                                <Badge variant="secondary">{aliasedData?.value ?? 'N/A'}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Multiple pages can share cached data under the same custom key, even if their prop names differ.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title="Fluent API">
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
