import { Head, router } from '@inertiajs/react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import contacts from '@/wayfinder/routes/contacts';
import fr from './manual-prefetch.fr';

export default function ManualPrefetch() {
    const { t } = usePageTranslation(fr);

    return (
        <>
            <Head title={t('Manual Prefetch')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Manual Prefetch"
                    docs="data-props/prefetching#programmatic-prefetching"
                    controller="app/Http/Controllers/Feature/PrefetchingController.php"
                >
                    <Rich text="Programmatic prefetching with <code>router.prefetch()</code>." />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title="router.prefetch()" description={t('Programmatically prefetch any URL with custom options.')}>
                        <div className="space-y-4">
                            <Button variant="outline" onClick={() => router.prefetch(contacts.index())}>
                                {t('Prefetch Contacts')}
                            </Button>

                            <div className="rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                                <p>
                                    {t(
                                        'Open DevTools Network tab, click the button, then navigate to Contacts in the sidebar. The page will load instantly from the prefetch cache.',
                                    )}
                                </p>
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

ManualPrefetch.layout = () => ({
    breadcrumbs: [{ title: 'Prefetching' }, { title: 'Manual Prefetch' }],
});
