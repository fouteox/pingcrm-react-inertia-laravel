import { Head, router, usePage } from '@inertiajs/react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import * as redirects from '@/wayfinder/routes/features/navigation/redirects';
import fr from './redirects.fr';

type RedirectsPageProps = {
    timestamp: string;
};

export default function Redirects({ timestamp }: RedirectsPageProps) {
    const { t } = usePageTranslation(fr);
    const { flash } = usePage();

    return (
        <>
            <Head title={t('Redirects')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Redirects" docs="the-basics/redirects" controller="app/Http/Controllers/Feature/NavigationController.php">
                    {t(
                        'Server-side redirect patterns in Inertia. All redirects from PUT, PATCH, and DELETE are automatically converted to 303 responses.',
                    )}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard infoCard title={t('Server Response')} className="lg:col-span-2">
                        <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">{t('Timestamp:')}</span>
                                <Badge variant="outline">{timestamp}</Badge>
                            </div>
                            {flash.message && (
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-muted-foreground">{t('Flash:')}</span>
                                    <Badge variant="default">{flash.message}</Badge>
                                </div>
                            )}
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="redirect()->back()"
                        description={t('The most common pattern. Redirects back to the previous page after processing a form or action.')}
                    >
                        <div className="space-y-3">
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text={"Uses <plain>Inertia::flash('message', ...)-&gt;back()</plain> to redirect back with flash data."}
                                    components={{ plain: <code /> }}
                                />
                            </p>
                            <Button variant="outline" size="sm" onClick={() => router.post(redirects.back.url(), {}, { preserveScroll: true })}>
                                {t('Submit and redirect back')}
                            </Button>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="to_route()"
                        description={t('Redirect to a specific named route. Commonly used after creating or updating a resource.')}
                    >
                        <div className="space-y-3">
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text={
                                        "Uses <plain>Inertia::flash(...)</plain> then <plain>to_route('features.navigation.redirects')</plain> to redirect to a named route."
                                    }
                                    components={{ plain: <code /> }}
                                />
                            </p>
                            <Button variant="outline" size="sm" onClick={() => router.post(redirects.toRoute.url())}>
                                {t('Submit and redirect to route')}
                            </Button>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Inertia::location()"
                        description={t('External redirects that leave the Inertia app. Generates a 409 response with an X-Inertia-Location header.')}
                    >
                        <div className="space-y-3">
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text="Triggers a full page visit to an external URL via <plain>window.location</plain>. The browser navigates away from the SPA entirely."
                                    components={{ plain: <code /> }}
                                />
                            </p>
                            <Button variant="outline" size="sm" onClick={() => router.post(redirects.external.url())}>
                                {t('Redirect externally')}
                            </Button>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('303 Redirect Behavior')}
                        description={t('PUT, PATCH, and DELETE requests are automatically converted to GET redirects via 303 status.')}
                    >
                        <div className="space-y-3">
                            <p className="text-xs text-muted-foreground">
                                {t(
                                    "This prevents browsers from resubmitting the original request method on redirect. Inertia's server-side adapter handles this automatically.",
                                )}
                            </p>
                            <div className="rounded-lg border border-dashed p-3 text-xs text-muted-foreground">
                                <p className="font-medium text-foreground">{t('How it works:')}</p>
                                <ol className="mt-2 list-inside list-decimal space-y-1">
                                    <li>{t('Client sends PUT/PATCH/DELETE request')}</li>
                                    <li>{t('Server responds with 303 redirect')}</li>
                                    <li>{t('Browser follows redirect with GET request')}</li>
                                    <li>{t('Inertia renders the redirected page')}</li>
                                </ol>
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

Redirects.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'Redirects' }],
});
