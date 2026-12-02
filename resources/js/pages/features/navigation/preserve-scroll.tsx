import { Head, router } from '@inertiajs/react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { preserveScroll } from '@/wayfinder/App/Http/Controllers/Feature/NavigationController';
import fr from './preserve-scroll.fr';

type PreserveScrollPageProps = {
    timestamp: string;
};

const ITEMS = Array.from({ length: 30 }, (_, index) => ({ id: index + 1 }));

export default function PreserveScroll({ timestamp }: PreserveScrollPageProps) {
    const { t } = usePageTranslation(fr);

    return (
        <>
            <Head title={t('Preserve Scroll')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Preserve Scroll"
                    docs="advanced/scroll-management#scroll-preservation"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    {t('Scroll position management. Scroll down, then click a reload button to see the difference.')}
                </FeatureHeader>

                <FeatureCard
                    title={t('Reload Options')}
                    description={t('Scroll down the list below, then click a button to reload. Compare scroll behavior.')}
                >
                    <div className="flex flex-wrap gap-3">
                        <div className="space-y-1">
                            <Button variant="destructive" onClick={() => router.visit(preserveScroll())}>
                                {t('Default (scroll to top)')}
                            </Button>
                            <p className="text-xs text-muted-foreground">{t('Page scrolls back to top.')}</p>
                        </div>
                        <div className="space-y-1">
                            <Button onClick={() => router.visit(preserveScroll(), { preserveScroll: true })}>preserveScroll: true</Button>
                            <p className="text-xs text-muted-foreground">{t('Scroll position maintained.')}</p>
                        </div>
                        <div className="space-y-1">
                            <Button variant="secondary" onClick={() => router.reload()}>
                                router.reload()
                            </Button>
                            <p className="text-xs text-muted-foreground">{t('Reload preserves scroll by default.')}</p>
                        </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">{t('Server timestamp:')}</span>
                        <Badge variant="outline">{timestamp}</Badge>
                    </div>
                </FeatureCard>

                <FeatureCard
                    title={t('Scroll Region')}
                    description={
                        <Rich
                            text="This container has <code>scroll-region</code>. Inertia tracks its scroll position separately."
                            components={{ code: <code className="rounded bg-muted px-1 py-0.5 text-xs" /> }}
                        />
                    }
                >
                    <div className="h-64 overflow-y-auto rounded-md border border-black/10 dark:border-white/10" scroll-region="">
                        <div className="space-y-2 p-3">
                            {ITEMS.map((item) => (
                                <div key={item.id} className="rounded-md border border-black/10 p-3 dark:border-white/10">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">{t('Item {{number}}', { number: item.id })}</span>
                                        <Badge variant="secondary" className="text-xs">
                                            #{item.id}
                                        </Badge>
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {t('This is item number {{number}}. Scroll down to see more items and test scroll preservation.', {
                                            number: item.id,
                                        })}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </FeatureCard>

                <div className="space-y-2">
                    {ITEMS.map((item) => (
                        <div key={item.id} className="rounded-xl bg-muted/30 p-4">
                            <div className="flex items-center justify-between">
                                <span className="font-medium">{t('Item {{number}}', { number: item.id })}</span>
                                <Badge variant="outline">#{item.id}</Badge>
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {t('This is item number {{number}}. Scroll down to see more items and test scroll preservation.', {
                                    number: item.id,
                                })}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

PreserveScroll.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'Preserve Scroll' }],
});
