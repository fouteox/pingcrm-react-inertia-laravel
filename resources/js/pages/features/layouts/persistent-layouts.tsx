import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import PersistentDemoLayout from '@/layouts/persistent-demo-layout';

export default function PersistentLayouts() {
    const { t } = useTranslation();
    const [pageCounter, setPageCounter] = useState(0);

    return (
        <>
            <Head title={t('Persistent Layouts')} />

            <div className="grid gap-6 lg:grid-cols-2">
                <FeatureCard title="Page 1 State" description="This state belongs to the page component. It resets every time you navigate.">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium">Page counter:</span>
                            <Button
                                variant="outline"
                                size="sm"
                                className="size-7 p-0"
                                aria-label="Decrement page counter"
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
                                aria-label="Increment page counter"
                                onClick={() => setPageCounter((count) => count + 1)}
                            >
                                +
                            </Button>
                        </div>

                        <p className="text-xs text-muted-foreground">
                            Increment this counter, switch to Page 2, then come back. This resets to 0 because the page component remounts. The
                            stopwatch and counter above persist because they live in the layout.
                        </p>
                    </div>
                </FeatureCard>

                <FeatureCard
                    infoCard
                    title="How It Works"
                    description={
                        <>
                            Pages declare their layouts with the <code className="text-xs">layout</code> property instead of wrapping their content in
                            JSX.
                        </>
                    }
                >
                    <div className="space-y-3">
                        <CodeBlock
                            title="Persistent (this page):"
                            code={`
                                PersistentLayouts.layout = [
                                  [AppLayout, { breadcrumbs }],
                                  PersistentDemoLayout,
                                ]

                                // No layout wrapper in the JSX
                            `}
                        />
                        <CodeBlock
                            title="Wrapper in JSX (non-persistent):"
                            code={`
                                <AppLayout breadcrumbs={...}>
                                  {/* page content */}
                                </AppLayout>
                            `}
                        />
                        <p className="text-xs text-muted-foreground">
                            With persistent layouts, Inertia keeps the layout instance mounted and only swaps the page it renders as{' '}
                            <code>children</code>. Layout state, intervals, and event listeners all survive navigation.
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
