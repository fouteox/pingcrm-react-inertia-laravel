import { Head } from '@inertiajs/react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import fr from './nested-layouts.fr';

export default function NestedLayouts() {
    const { t } = usePageTranslation(fr);

    return (
        <>
            <Head title={t('Nested Layouts')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Nested Layouts"
                    docs="the-basics/layouts#nested-layouts"
                    controller="app/Http/Controllers/Feature/LayoutController.php"
                >
                    <Rich text="Multi-level layout nesting using <code>Page.layout = [Outer, Inner]</code>." />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title={t('How Nesting Works')} description={t('Pass an array of layouts to nest them from outermost to innermost.')}>
                        <div className="space-y-3">
                            <CodeBlock
                                code={`
                                    import AppLayout from './app-layout'
                                    import SectionLayout from './section-layout'

                                    Page.layout = [AppLayout, SectionLayout]
                                `}
                            />
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text={
                                        'This renders as: <plain>AppLayout &gt; SectionLayout &gt; Page Content</plain>. Each layout renders its <plain>children</plain> prop for its child content.'
                                    }
                                    components={{ plain: <code /> }}
                                />
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('Nesting Visualization')} description={t('How nested layouts wrap around page content.')}>
                        <div className="rounded-md border-2 border-blue-300 p-3 dark:border-blue-700">
                            <p className="mb-2 text-xs font-semibold text-blue-600 dark:text-blue-400">{t('App Layout (outermost)')}</p>
                            <div className="rounded-md border-2 border-green-300 p-3 dark:border-green-700">
                                <p className="mb-2 text-xs font-semibold text-green-600 dark:text-green-400">{t('Section Layout (middle)')}</p>
                                <div className="rounded-md border-2 border-orange-300 p-3 dark:border-orange-700">
                                    <p className="text-xs font-semibold text-orange-600 dark:text-orange-400">{t('Page Content (innermost)')}</p>
                                    <p className="mt-1 text-xs text-muted-foreground">{t('This is where your page component renders.')}</p>
                                </div>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        className="lg:col-span-2"
                        title={t("This App's Layout Structure")}
                        description={t('How this demo app uses layouts.')}
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <CodeBlock
                                    title={t('Standard pages:')}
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
                                    <Rich
                                        text="A single default layout, set once in <plain>createInertiaApp</plain>. The page only declares the props it passes to that layout."
                                        components={{ plain: <code /> }}
                                    />
                                </p>
                            </div>
                            <div>
                                <CodeBlock
                                    title={t('Persistent nested:')}
                                    code={`
                                        Page.layout = [
                                          [AppLayout, { breadcrumbs: [...] }],
                                          PersistentDemoLayout,
                                        ]

                                        // The page returns its content only
                                    `}
                                />
                                <p className="mt-2 text-xs text-muted-foreground">
                                    {t('The JSX has no layout wrapper. Inertia manages both layouts externally.')}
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
