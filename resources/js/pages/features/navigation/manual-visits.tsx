import { Head, router, usePage } from '@inertiajs/react';
import { useRef } from 'react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePageTranslation } from '@/hooks/use-page-translation';
import { manualVisits } from '@/wayfinder/App/Http/Controllers/Feature/NavigationController';
import fr from './manual-visits.fr';

type ManualVisitsPageProps = {
    timestamp: string;
    counter: number;
};

export default function ManualVisits({ timestamp, counter }: ManualVisitsPageProps) {
    const { t } = usePageTranslation(fr);
    const { url } = usePage();

    const pushCount = useRef(0);

    function pushUrl() {
        pushCount.current++;
        router.push({
            url: manualVisits.url({ query: { pushed: pushCount.current } }),
        });
    }

    function replaceUrl() {
        router.replace({
            url: manualVisits.url({ query: { replaced: Date.now() } }),
        });
    }

    function pushWithProps() {
        router.push<ManualVisitsPageProps>({
            props: (currentProps) => ({
                ...currentProps,
                counter: currentProps.counter + 1,
            }),
        });
    }

    function pushWithPropCallback() {
        router.push<ManualVisitsPageProps>({
            url: manualVisits.url({ query: { updated: Date.now() } }),
            props: (currentProps) => ({
                ...currentProps,
                counter: currentProps.counter * 10,
                timestamp: t('Client-side override at {{time}}', { time: new Date().toLocaleTimeString() }),
            }),
        });
    }

    return (
        <>
            <Head title={t('Client-Side Visits')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Client-Side Visits"
                    docs="the-basics/manual-visits"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    {t('Client-side navigation using router.push() and router.replace(). Update the URL and props without a server request.')}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard infoCard className="lg:col-span-2" title={t('Current State')}>
                        <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">{t('URL:')}</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {url}
                                </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">{t('Timestamp:')}</span>
                                <Badge variant="outline">{timestamp}</Badge>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">{t('Counter:')}</span>
                                <Badge variant="outline" className="min-w-8 justify-center tabular-nums">
                                    {counter}
                                </Badge>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard title={t('URL Replacement')} description={t('Change the browser URL without making a server request.')}>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">router.push()</h4>
                                <Button variant="outline" className="w-full" onClick={pushUrl}>
                                    {t('Push new URL')}
                                </Button>
                                <p className="text-xs text-muted-foreground">
                                    {t('Adds a new history entry. Press Back to return to the previous URL.')}
                                </p>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">router.replace()</h4>
                                <Button variant="outline" className="w-full" onClick={replaceUrl}>
                                    {t('Replace current URL')}
                                </Button>
                                <p className="text-xs text-muted-foreground">{t('Overwrites the current history entry. Back skips this URL.')}</p>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Prop Replacement')}
                        description={t('Update page props client-side. Use the callback form to spread existing props and override specific ones.')}
                    >
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">{t('Increment a single prop')}</h4>
                                <Button variant="outline" className="w-full" onClick={pushWithProps}>
                                    {t('Increment counter')}
                                </Button>
                                <p className="text-xs text-muted-foreground">
                                    {t('Spreads current props and overrides counter. Other props stay unchanged.')}
                                </p>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">{t('Props callback')}</h4>
                                <Button variant="outline" className="w-full" onClick={pushWithPropCallback}>
                                    {t('Transform props + URL')}
                                </Button>
                                <p className="text-xs text-muted-foreground">
                                    {t('Receives current props as an argument. Multiplies the counter by 10 and overrides the timestamp.')}
                                </p>
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

ManualVisits.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'Client-Side Visits' }],
});
