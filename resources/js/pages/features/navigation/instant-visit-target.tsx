import { Head, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { instantVisits } from '@/wayfinder/routes/features/navigation';

// Toutes les props sont optionnelles : une visite instantanée rend la page avant la réponse du serveur.
type InstantVisitTargetPageProps = {
    greeting?: string;
    serverTimestamp?: string;
    items?: Array<{ id: number; name: string }>;
};

const SKELETON_ROWS = [1, 2, 3];

export default function InstantVisitTarget({ greeting, serverTimestamp, items }: InstantVisitTargetPageProps) {
    const { t } = useTranslation();

    return (
        <>
            <Head title={t('Instant Visit Target')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Instant Visit Target"
                    docs="the-basics/manual-visits#client-side-visits"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    This page has an artificial server delay. With instant visits, the component renders immediately with placeholder props.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard infoCard title="Server Data" description="Props received from the server response.">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Greeting</span>
                                <Badge variant="outline">{greeting ?? 'Loading...'}</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Timestamp</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {serverTimestamp ?? 'Waiting for server...'}
                                </Badge>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title="Items List" description="Items loaded from the server.">
                        {items?.length ? (
                            <div className="space-y-2">
                                {items.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2">
                                        <span className="text-sm">{item.name}</span>
                                        <Badge variant="secondary" className="text-xs">
                                            ID: {item.id}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {SKELETON_ROWS.map((row) => (
                                    <div key={row} className="h-10 animate-pulse rounded bg-muted" />
                                ))}
                                <p className="text-xs text-muted-foreground">Waiting for server data...</p>
                            </div>
                        )}
                    </FeatureCard>

                    <FeatureCard className="lg:col-span-2" title="Back to Source">
                        <Button onClick={() => router.visit(instantVisits.url())}>Back to Instant Visits</Button>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

InstantVisitTarget.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'Instant Visits' }, { title: 'Target Page' }],
});
