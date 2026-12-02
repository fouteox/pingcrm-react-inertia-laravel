import { Head, router } from '@inertiajs/react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { progressSlow } from '@/wayfinder/App/Http/Controllers/Feature/EventController';
import fr from './progress.fr';

const STEPS = [
    'Visit starts. Delay timer begins (default 250ms)',
    'If still loading after delay. Progress bar appears',
    'Bar trickles forward automatically (easing animation)',
    'Visit completes. Bar fills to 100% and fades out',
];

export default function Progress() {
    const { t } = usePageTranslation(fr);

    return (
        <>
            <Head title={t('Progress Bar')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Progress Bar" docs="advanced/progress-indicators" controller="app/Http/Controllers/Feature/EventController.php">
                    {t('Built-in progress indicator with configurable delay, color, and spinner.')}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('Trigger Progress')}
                        description={t('The progress bar appears after a configurable delay (default 250ms).')}
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" onClick={() => router.get(progressSlow.url())}>
                                    {t('Slow Request (2s)')}
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => router.reload()}>
                                    {t('Normal Reload')}
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => router.reload({ showProgress: false })}>
                                    {t('No Progress Bar')}
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {t('The slow request takes 2 seconds. Watch the progress bar at the top of the page.')}
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('Configuration')} description={<Rich text="Set in <code>createInertiaApp</code>." />}>
                        <CodeBlock
                            title="resources/js/app.tsx"
                            code={`
                                createInertiaApp({
                                  progress: {
                                    color: '#4B5563',      // bar color, set by this app
                                    // delay: 250,         // ms before bar shows (default)
                                    // includeCSS: true,   // include NProgress styles (default)
                                    // showSpinner: false, // show spinner icon (default)
                                  },
                                })
                            `}
                        />
                    </FeatureCard>

                    <FeatureCard infoCard title={t('Per-Visit Control')} description={t('Disable progress bar for specific visits.')}>
                        <div className="space-y-3">
                            <CodeBlock
                                title={t('Disable per visit:')}
                                code={`
                                    router.get('/url', {}, {
                                      showProgress: false,
                                    })
                                `}
                            />
                            <CodeBlock
                                title={t('Async visits:')}
                                code={`
                                    // Async requests hide progress by default
                                    router.get('/url', {}, {
                                      async: true,
                                      showProgress: true, // opt-in
                                    })
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('How It Works')}>
                        <div className="space-y-3">
                            {STEPS.map((step, index) => (
                                <div key={step} className="flex items-center gap-3">
                                    <Badge variant="outline" className="w-16 justify-center">
                                        {index + 1}
                                    </Badge>
                                    <span className="text-sm">{t(step)}</span>
                                </div>
                            ))}
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

Progress.layout = () => ({
    breadcrumbs: [{ title: 'Events & Lifecycle' }, { title: 'Progress Bar' }],
});
