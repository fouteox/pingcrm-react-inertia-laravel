import { Head, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { progressSlow } from '@/wayfinder/App/Http/Controllers/Feature/EventController';

const STEPS = [
    'Visit starts. Delay timer begins (default 250ms)',
    'If still loading after delay. Progress bar appears',
    'Bar trickles forward automatically (easing animation)',
    'Visit completes. Bar fills to 100% and fades out',
];

export default function Progress() {
    const { t } = useTranslation();

    return (
        <>
            <Head title={t('Progress Bar')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Progress Bar" docs="advanced/progress-indicators" controller="app/Http/Controllers/Feature/EventController.php">
                    Built-in progress indicator with configurable delay, color, and spinner.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title="Trigger Progress" description="The progress bar appears after a configurable delay (default 250ms).">
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" onClick={() => router.get(progressSlow.url())}>
                                    Slow Request (2s)
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => router.reload()}>
                                    Normal Reload
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => router.reload({ showProgress: false })}>
                                    No Progress Bar
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                The slow request takes 2 seconds. Watch the progress bar at the top of the page.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        title="Configuration"
                        description={
                            <>
                                Set in <code className="text-xs">createInertiaApp</code>.
                            </>
                        }
                    >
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

                    <FeatureCard infoCard title="Per-Visit Control" description="Disable progress bar for specific visits.">
                        <div className="space-y-3">
                            <CodeBlock
                                title="Disable per visit:"
                                code={`
                                    router.get('/url', {}, {
                                      showProgress: false,
                                    })
                                `}
                            />
                            <CodeBlock
                                title="Async visits:"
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

                    <FeatureCard infoCard title="How It Works">
                        <div className="space-y-3">
                            {STEPS.map((step, index) => (
                                <div key={step} className="flex items-center gap-3">
                                    <Badge variant="outline" className="w-16 justify-center">
                                        {index + 1}
                                    </Badge>
                                    <span className="text-sm">{step}</span>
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
