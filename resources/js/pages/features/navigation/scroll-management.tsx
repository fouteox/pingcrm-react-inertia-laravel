import { Head, Link, router } from '@inertiajs/react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { scrollManagement } from '@/wayfinder/routes/features/navigation';
import fr from './scroll-management.fr';

type ScrollManagementPageProps = {
    timestamp: string;
    items: Array<{ id: number; title: string; description: string }>;
};

export default function ScrollManagement({ items }: ScrollManagementPageProps) {
    const { t } = usePageTranslation(fr);

    return (
        <>
            <Head title={t('Scroll Management')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Scroll Management"
                    docs="advanced/scroll-management"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    {t('Inertia resets scroll position to the top on every page visit and restores it during back/forward navigation.')}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('Scroll Behavior')}
                        description={t('By default, scroll resets to the top on navigation. Use preserveScroll to keep the current position.')}
                    >
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">{t('Default (resets scroll)')}</h4>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="sm" onClick={() => router.visit(scrollManagement.url())}>
                                        router.visit()
                                    </Button>
                                    <Link href={scrollManagement.url()} className="text-sm text-primary underline underline-offset-2">
                                        &lt;Link&gt;
                                    </Link>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">preserveScroll: true</h4>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.visit(scrollManagement.url(), { preserveScroll: true })}
                                    >
                                        router.visit()
                                    </Button>
                                    <Link href={scrollManagement.url()} preserveScroll className="text-sm text-primary underline underline-offset-2">
                                        &lt;Link preserveScroll&gt;
                                    </Link>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">preserveScroll: callback</h4>
                                <p className="text-xs text-muted-foreground">{t('Dynamically decide based on the response.')}</p>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                        router.visit(scrollManagement.url(), {
                                            preserveScroll: (page) => page.props.timestamp !== null,
                                        })
                                    }
                                >
                                    preserveScroll: callback
                                </Button>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Scroll Regions')}
                        description={t('Track scroll position for elements with overflow, not just the document.')}
                    >
                        <div className="space-y-3">
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text="Add the <plain>scroll-region</plain> attribute to any scrollable container. Inertia will track and restore its scroll position during back/forward navigation."
                                    components={{ plain: <code /> }}
                                />
                            </p>
                            <div
                                scroll-region=""
                                className="h-48 space-y-2 overflow-y-auto rounded-lg border border-black/10 p-3 dark:border-white/10"
                            >
                                {items.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2">
                                        <div>
                                            <span className="text-sm font-medium">{item.title}</span>
                                            <p className="text-xs text-muted-foreground">{item.description}</p>
                                        </div>
                                        <Badge variant="secondary" className="text-xs">
                                            #{item.id}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {t(
                                    'Scroll down in the list above, navigate away, then use the browser back button. The scroll position will be restored.',
                                )}
                            </p>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

ScrollManagement.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'Scroll Management' }],
});
