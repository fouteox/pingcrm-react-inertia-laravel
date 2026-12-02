import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';

export default function NestedLayouts() {
    const { t } = useTranslation();

    return (
        <>
            <Head title={t('Nested Layouts')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Nested Layouts"
                    docs="the-basics/layouts#nested-layouts"
                    controller="app/Http/Controllers/Feature/LayoutController.php"
                >
                    Multi-level layout nesting using <code className="text-xs">Page.layout = [Outer, Inner]</code>.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title="How Nesting Works" description="Pass an array of layouts to nest them from outermost to innermost.">
                        <div className="space-y-3">
                            <CodeBlock
                                code={`
                                    import AppLayout from './app-layout'
                                    import SectionLayout from './section-layout'

                                    Page.layout = [AppLayout, SectionLayout]
                                `}
                            />
                            <p className="text-xs text-muted-foreground">
                                This renders as: <code>AppLayout &gt; SectionLayout &gt; Page Content</code>. Each layout renders its{' '}
                                <code>children</code> prop for its child content.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title="Nesting Visualization" description="How nested layouts wrap around page content.">
                        <div className="rounded-md border-2 border-blue-300 p-3 dark:border-blue-700">
                            <p className="mb-2 text-xs font-semibold text-blue-600 dark:text-blue-400">App Layout (outermost)</p>
                            <div className="rounded-md border-2 border-green-300 p-3 dark:border-green-700">
                                <p className="mb-2 text-xs font-semibold text-green-600 dark:text-green-400">Section Layout (middle)</p>
                                <div className="rounded-md border-2 border-orange-300 p-3 dark:border-orange-700">
                                    <p className="text-xs font-semibold text-orange-600 dark:text-orange-400">Page Content (innermost)</p>
                                    <p className="mt-1 text-xs text-muted-foreground">This is where your page component renders.</p>
                                </div>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard className="lg:col-span-2" title="This App's Layout Structure" description="How this demo app uses layouts.">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <CodeBlock
                                    title="Standard pages:"
                                    code={`
                                        // app.tsx
                                        createInertiaApp({
                                          layout: (name) => AppLayout,
                                        })

                                        // Page: layout props only
                                        Page.layout = () => ({
                                          breadcrumbs: [...],
                                        })
                                    `}
                                />
                                <p className="mt-2 text-xs text-muted-foreground">
                                    A single default layout, set once in <code>createInertiaApp</code>. The page only declares the props it passes to
                                    that layout.
                                </p>
                            </div>
                            <div>
                                <CodeBlock
                                    title="Persistent nested:"
                                    code={`
                                        Page.layout = [
                                          [AppLayout, { breadcrumbs: [...] }],
                                          PersistentDemoLayout,
                                        ]

                                        // The page returns its content only
                                    `}
                                />
                                <p className="mt-2 text-xs text-muted-foreground">
                                    The JSX has no layout wrapper. Inertia manages both layouts externally.
                                </p>
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

NestedLayouts.layout = () => ({
    breadcrumbs: [{ title: 'Layouts & Head' }, { title: 'Nested Layouts' }],
});
