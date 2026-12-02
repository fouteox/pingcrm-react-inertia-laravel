import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { instantVisitTarget } from '@/wayfinder/routes/features/navigation';

type InstantVisitsPageProps = {
    sourceTimestamp: string;
    message: string;
};

const TARGET_COMPONENT = 'features/navigation/instant-visit-target';

const targetUrl = instantVisitTarget.url({ query: { delay: 2 } });

function visitBasic() {
    router.visit(targetUrl, {
        component: TARGET_COMPONENT,
    });
}

function visitWithPlaceholderProps() {
    router.visit(targetUrl, {
        component: TARGET_COMPONENT,
        pageProps: (_currentProps, sharedProps) => ({
            ...sharedProps,
            greeting: 'Loading from server...',
            serverTimestamp: 'Fetching...',
            items: [],
        }),
    });
}

function visitWithCallbackProps() {
    router.visit(targetUrl, {
        component: TARGET_COMPONENT,
        pageProps: (currentProps, sharedProps) => ({
            ...sharedProps,
            greeting: `Navigating from source (was: "${String(currentProps.message)}")`,
            serverTimestamp: 'Waiting for server...',
        }),
    });
}

export default function InstantVisits({ sourceTimestamp, message }: InstantVisitsPageProps) {
    const { t } = useTranslation();

    return (
        <>
            <Head title={t('Instant Visits')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Instant Visits"
                    docs="the-basics/manual-visits#client-side-visits"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    Navigate to a component instantly before the server responds using <code className="text-xs">component</code> and{' '}
                    <code className="text-xs">pageProps</code> options.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard infoCard title="Current Page State" description="Props on this page (used by the callback demo).">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">message</span>
                                <Badge variant="outline">{message}</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">sourceTimestamp</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {sourceTimestamp}
                                </Badge>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title="How It Works">
                        <div className="space-y-3 text-xs">
                            <div className="rounded-md border border-black/10 p-2 dark:border-white/10">
                                <p className="font-semibold">1. Instant swap</p>
                                <p className="text-muted-foreground">The target component renders immediately with placeholder or shared props.</p>
                            </div>
                            <div className="rounded-md border border-black/10 p-2 dark:border-white/10">
                                <p className="font-semibold">2. Server request</p>
                                <p className="text-muted-foreground">The actual HTTP request fires in the background.</p>
                            </div>
                            <div className="rounded-md border border-black/10 p-2 dark:border-white/10">
                                <p className="font-semibold">3. Props update</p>
                                <p className="text-muted-foreground">
                                    When the server responds, real props silently replace the placeholders. Redirects also work correctly.
                                </p>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Basic Instant Visit"
                        description={
                            <>
                                Provide a <code className="text-xs">component</code> name. The page swaps immediately with shared props. The target
                                component should handle missing page-specific props gracefully (e.g. optional chaining). Server response replaces
                                props when ready.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <Button onClick={visitBasic}>Visit Target (2s delay)</Button>
                            <CodeBlock
                                code={`
                                    router.visit(targetUrl, {
                                      component: 'features/.../target',
                                    })
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="With Placeholder Props"
                        description={
                            <>
                                Use <code className="text-xs">pageProps</code> callback to provide placeholder props. When{' '}
                                <code className="text-xs">pageProps</code> is provided, shared props are not automatically carried over, so spread
                                them yourself.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <Button onClick={visitWithPlaceholderProps}>Visit with Placeholders</Button>
                            <CodeBlock
                                code={`
                                    router.visit(targetUrl, {
                                      component: 'features/.../target',
                                      pageProps: (_, sharedProps) => ({
                                        ...sharedProps,
                                        greeting: 'Loading from server...',
                                        items: [],
                                      }),
                                    })
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Callback Props"
                        description={
                            <>
                                Pass <code className="text-xs">pageProps</code> as a function. Receives current page props and shared props as
                                arguments.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <Button onClick={visitWithCallbackProps}>Visit with Callback</Button>
                            <CodeBlock
                                code={`
                                    router.visit(targetUrl, {
                                      component: "features/.../target",
                                      pageProps: (currentProps, sharedProps) => ({
                                        ...sharedProps,
                                        greeting: \`Navigating from source (was: "\${currentProps.message}")\`,
                                      }),
                                    })
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Link Component"
                        description={
                            <>
                                Use the <code className="text-xs">component</code> prop on <code className="text-xs">&lt;Link&gt;</code> for
                                declarative instant visits.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <Link
                                href={targetUrl}
                                component={TARGET_COMPONENT}
                                className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-xs hover:bg-primary/90"
                            >
                                Link with component
                            </Link>
                            <CodeBlock
                                code={`
                                    <Link
                                      href={targetUrl}
                                      component="features/.../target"
                                    >
                                      Link with component
                                    </Link>
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard className="lg:col-span-2" title="API Reference">
                        <div className="grid gap-3 sm:grid-cols-3">
                            <CodeBlock
                                title="router.visit()"
                                code={`
                                    router.visit(url, {
                                      component: 'page/name',
                                      pageProps: { ... },
                                    })
                                `}
                            />
                            <CodeBlock
                                title="<Link>"
                                code={`
                                    <Link
                                      href="/target"
                                      component="page/name"
                                      pageProps={{ ... }}
                                    />
                                `}
                            />
                            <CodeBlock
                                title="pageProps callback"
                                code={`
                                    pageProps: (current, shared) => ({
                                      ...shared,
                                      custom: 'value',
                                    })
                                `}
                            />
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

InstantVisits.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'Instant Visits' }],
});
