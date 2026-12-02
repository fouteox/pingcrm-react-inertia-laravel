import { Head, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { preserveScroll } from '@/wayfinder/App/Http/Controllers/Feature/NavigationController';

type PreserveScrollPageProps = {
    timestamp: string;
};

const ITEMS = Array.from({ length: 30 }, (_, index) => ({
    id: index + 1,
    title: `Item ${index + 1}`,
    description: `This is item number ${index + 1}. Scroll down to see more items and test scroll preservation.`,
}));

export default function PreserveScroll({ timestamp }: PreserveScrollPageProps) {
    const { t } = useTranslation();

    return (
        <>
            <Head title={t('Preserve Scroll')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Preserve Scroll"
                    docs="advanced/scroll-management#scroll-preservation"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    Scroll position management. Scroll down, then click a reload button to see the difference.
                </FeatureHeader>

                <FeatureCard title="Reload Options" description="Scroll down the list below, then click a button to reload. Compare scroll behavior.">
                    <div className="flex flex-wrap gap-3">
                        <div className="space-y-1">
                            <Button variant="destructive" onClick={() => router.visit(preserveScroll())}>
                                Default (scroll to top)
                            </Button>
                            <p className="text-xs text-muted-foreground">Page scrolls back to top.</p>
                        </div>
                        <div className="space-y-1">
                            <Button onClick={() => router.visit(preserveScroll(), { preserveScroll: true })}>preserveScroll: true</Button>
                            <p className="text-xs text-muted-foreground">Scroll position maintained.</p>
                        </div>
                        <div className="space-y-1">
                            <Button variant="secondary" onClick={() => router.reload()}>
                                router.reload()
                            </Button>
                            <p className="text-xs text-muted-foreground">Reload preserves scroll by default.</p>
                        </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Server timestamp:</span>
                        <Badge variant="outline">{timestamp}</Badge>
                    </div>
                </FeatureCard>

                <FeatureCard
                    title="Scroll Region"
                    description={
                        <>
                            This container has <code className="rounded bg-muted px-1 py-0.5 text-xs">scroll-region</code>. Inertia tracks its scroll
                            position separately.
                        </>
                    }
                >
                    <div className="h-64 overflow-y-auto rounded-md border border-black/10 dark:border-white/10" scroll-region="">
                        <div className="space-y-2 p-3">
                            {ITEMS.map((item) => (
                                <div key={item.id} className="rounded-md border border-black/10 p-3 dark:border-white/10">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">{item.title}</span>
                                        <Badge variant="secondary" className="text-xs">
                                            #{item.id}
                                        </Badge>
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </FeatureCard>

                <div className="space-y-2">
                    {ITEMS.map((item) => (
                        <div key={item.id} className="rounded-xl bg-muted/30 p-4">
                            <div className="flex items-center justify-between">
                                <span className="font-medium">{item.title}</span>
                                <Badge variant="outline">#{item.id}</Badge>
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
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
