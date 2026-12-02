import { Head, router } from '@inertiajs/react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePageTranslation } from '@/hooks/use-page-translation';
import { instantVisits } from '@/wayfinder/routes/features/navigation';
import fr from './instant-visit-target.fr';

// Toutes les props sont optionnelles : une visite instantanée rend la page avant la réponse du serveur.
type InstantVisitTargetPageProps = {
    greeting?: string;
    serverTimestamp?: string;
    items?: Array<{ id: number; name: string }>;
};

const SKELETON_ROWS = [1, 2, 3];

export default function InstantVisitTarget({ greeting, serverTimestamp, items }: InstantVisitTargetPageProps) {
    const { t } = usePageTranslation(fr);

    return (
        <>
            <Head title={t('Instant Visit Target')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Instant Visit Target"
                    docs="the-basics/manual-visits#client-side-visits"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    {t('This page has an artificial server delay. With instant visits, the component renders immediately with placeholder props.')}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard infoCard title={t('Server Data')} description={t('Props received from the server response.')}>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Greeting')}</span>
                                <Badge variant="outline">{greeting ?? t('Loading...')}</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Timestamp')}</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {serverTimestamp ?? t('Waiting for server...')}
                                </Badge>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('Items List')} description={t('Items loaded from the server.')}>
                        {items?.length ? (
                            <div className="space-y-2">
                                {items.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2">
                                        <span className="text-sm">{item.name}</span>
                                        <Badge variant="secondary" className="text-xs">
                                            {t('ID: {{id}}', { id: item.id })}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {SKELETON_ROWS.map((row) => (
                                    <div key={row} className="h-10 animate-pulse rounded bg-muted" />
                                ))}
                                <p className="text-xs text-muted-foreground">{t('Waiting for server data...')}</p>
                            </div>
                        )}
                    </FeatureCard>

                    <FeatureCard className="lg:col-span-2" title={t('Back to Source')}>
                        <Button onClick={() => router.visit(instantVisits.url())}>{t('Back to Instant Visits')}</Button>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

InstantVisitTarget.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'Instant Visits' }, { title: 'Target Page' }],
});
