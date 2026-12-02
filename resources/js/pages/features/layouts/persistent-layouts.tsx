import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import AppLayout from '@/layouts/app-layout';
import PersistentDemoLayout from '@/layouts/persistent-demo-layout';
import fr from './persistent-layouts.fr';

export default function PersistentLayouts() {
    const { t } = usePageTranslation(fr);
    const [pageCounter, setPageCounter] = useState(0);

    return (
        <>
            <Head title={t('Persistent Layouts')} />

            <div className="grid gap-6 lg:grid-cols-2">
                <FeatureCard
                    title={t('Page 1 State')}
                    description={t('This state belongs to the page component. It resets every time you navigate.')}
                >
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium">{t('Page counter:')}</span>
                            <Button
                                variant="outline"
                                size="sm"
                                className="size-7 p-0"
                                aria-label={t('Decrement page counter')}
                                onClick={() => setPageCounter((count) => count - 1)}
                            >
                                -
                            </Button>
                            <Badge variant="secondary" className="font-mono text-base" data-test="page-counter">
                                {pageCounter}
                            </Badge>
                            <Button
                                variant="outline"
                                size="sm"
                                className="size-7 p-0"
                                aria-label={t('Increment page counter')}
                                onClick={() => setPageCounter((count) => count + 1)}
                            >
                                +
                            </Button>
                        </div>

                        <p className="text-xs text-muted-foreground">
                            {t(
                                'Increment this counter, switch to Page 2, then come back. This resets to 0 because the page component remounts. The stopwatch and counter above persist because they live in the layout.',
                            )}
                        </p>
                    </div>
                </FeatureCard>

                <FeatureCard
                    infoCard
                    title={t('How It Works')}
                    description={
                        <Rich text="Pages declare their layouts with the <code>layout</code> property instead of wrapping their content in JSX." />
                    }
                >
                    <div className="space-y-3">
                        <CodeBlock
                            title={t('Persistent (this page):')}
                            code={`
                                PersistentLayouts.layout = [
                                  [AppLayout, { breadcrumbs }],
                                  PersistentDemoLayout,
                                ]

                                // No layout wrapper in the JSX
                            `}
                        />
                        <CodeBlock
                            title={t('Wrapper in JSX (non-persistent):')}
                            code={`
                                <AppLayout breadcrumbs={...}>
                                  {/* page content */}
                                </AppLayout>
                            `}
                        />
                        <p className="text-xs text-muted-foreground">
                            <Rich
                                text="With persistent layouts, Inertia keeps the layout instance mounted and only swaps the page it renders as <plain>children</plain>. Layout state, intervals, and event listeners all survive navigation."
                                components={{ plain: <code /> }}
                            />
                        </p>
                    </div>
                </FeatureCard>
            </div>
        </>
    );
}

// Même pile sur les deux pages : React retrouve les mêmes composants aux mêmes
// positions et conserve leur état. AppLayout reste aussi celui des autres pages.
PersistentLayouts.layout = [[AppLayout, { breadcrumbs: [{ title: 'Layouts & Head' }, { title: 'Persistent Layouts' }] }], PersistentDemoLayout];
