import { Head, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { historyAction, historyManagement } from '@/wayfinder/App/Http/Controllers/Feature/NavigationController';

type HistoryManagementPageProps = {
    visit: number;
    timestamp: string;
};

export default function HistoryManagement({ visit, timestamp }: HistoryManagementPageProps) {
    const { t } = useTranslation();
    const { url } = usePage();

    function nextVisit() {
        return historyManagement({ query: { visit: visit + 1 } });
    }

    return (
        <>
            <Head title={t('History Management')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="History Management"
                    docs="the-basics/manual-visits#browser-history"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    Control how visits affect the browser history stack.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard infoCard className="lg:col-span-2" title="Current State">
                        <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">Visit #</span>
                                <Badge variant="secondary" className="min-w-8 justify-center text-lg tabular-nums">
                                    {visit}
                                </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">URL:</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {url}
                                </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">Timestamp:</span>
                                <Badge variant="outline" className="text-xs">
                                    {timestamp}
                                </Badge>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="replace: true vs push"
                        description="Push adds a new history entry. Replace overwrites the current one. Click each a few times, then use the browser Back button to see the difference."
                    >
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Button variant="outline" className="w-full" onClick={() => router.get(nextVisit())}>
                                    Push (default)
                                </Button>
                                <p className="text-xs text-muted-foreground">Each click adds a history entry. Back returns to the previous visit.</p>
                            </div>

                            <div className="space-y-2">
                                <Button className="w-full" onClick={() => router.get(nextVisit(), {}, { replace: true })}>
                                    Replace
                                </Button>
                                <p className="text-xs text-muted-foreground">
                                    Each click overwrites the current entry. Back skips replaced visits entirely.
                                </p>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="preserveUrl: true"
                        description="Makes a server request but keeps the browser URL unchanged. First use the Push button a few times to increase the visit number, then try these."
                    >
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Button
                                    className="w-full"
                                    onClick={() => router.post(historyAction(), {}, { preserveUrl: true, preserveScroll: true })}
                                >
                                    POST (preserveUrl)
                                </Button>
                                <p className="text-xs text-muted-foreground">The timestamp updates but the URL stays the same.</p>
                            </div>

                            <div className="space-y-2">
                                <Button
                                    variant="outline"
                                    className="w-full"
                                    onClick={() => router.post(historyAction(), {}, { preserveScroll: true })}
                                >
                                    POST (default)
                                </Button>
                                <p className="text-xs text-muted-foreground">For comparison. The URL may update.</p>
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

HistoryManagement.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'History Management' }],
});
