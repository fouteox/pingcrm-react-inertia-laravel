import { Head, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';

export default function SharedProps() {
    const { t } = useTranslation();
    const page = usePage();
    const { auth, locale, sidebarOpen, queryMethod, reverb, translations, errors } = page.props;

    // Le catalogue n'est envoyé qu'au premier chargement : seul son nombre de clés est affiché. Le
    // compte se limite à la langue servie, car i18next ajoute ensuite sa langue de repli au même objet.
    const catalog = (translations as Record<string, { translation: Record<string, string> }> | null)?.[locale];
    const translationKeyCount = catalog ? Object.keys(catalog.translation).length : null;

    return (
        <>
            <Head title={t('Shared Props')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Shared Props" docs="data-props/shared-data" controller="app/Http/Controllers/Feature/StateController.php">
                    Global data shared across all pages via <code className="text-xs">HandleInertiaRequests</code> middleware.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Current Shared Props"
                        description={
                            <>
                                Accessed via <code className="text-xs">usePage()</code>. Available on every page without explicitly passing them.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Auth User</span>
                                    <Badge variant="outline" className="text-xs">
                                        {auth.user?.name ?? 'null'}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">User Email</span>
                                    <Badge variant="outline" className="font-mono text-xs">
                                        {auth.user?.email ?? 'null'}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Locale</span>
                                    <Badge variant="secondary">{locale}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Sidebar Open</span>
                                    <Badge variant={sidebarOpen ? 'default' : 'secondary'}>{String(sidebarOpen)}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Query Method</span>
                                    <Badge variant={queryMethod ? 'default' : 'secondary'}>{String(queryMethod)}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Reverb</span>
                                    <Badge variant="outline" className="font-mono text-xs">
                                        {reverb.scheme}://{reverb.host}:{reverb.port}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Translations</span>
                                    <Badge variant={translationKeyCount === null ? 'secondary' : 'outline'} className="text-xs">
                                        {translationKeyCount === null ? 'null' : `${translationKeyCount} keys`}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">Errors</span>
                                    <Badge variant={Object.keys(errors).length > 0 ? 'destructive' : 'secondary'}>{Object.keys(errors).length}</Badge>
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                <code>translations</code> carries the full catalog on the first page load only. Inertia visits receive{' '}
                                <code>null</code>.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        title="usePage() Data"
                        description={
                            <>
                                The full <code className="text-xs">usePage()</code> object includes props, url, component, and more.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">URL</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {page.url}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Component</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {page.component}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Version</span>
                                <Badge variant="secondary">{page.version ?? 'null'}</Badge>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        className="lg:col-span-2"
                        title="Server Configuration"
                        description="How shared props are defined in the HandleInertiaRequests middleware."
                    >
                        <CodeBlock
                            code={`
                                // app/Http/Middleware/HandleInertiaRequests.php

                                public function share(Request $request): array
                                {
                                    $locale = app()->getLocale();
                                    $reverbHost = Config::string('reverb.client.host');
                                    $reverbPort = Config::integer('reverb.client.port');
                                    $reverbScheme = Config::string('reverb.client.scheme');

                                    return [
                                        ...parent::share($request),
                                        'auth' => fn () => [
                                            'user' => $request->user() ? new UserResource($request->user()) : null,
                                        ],
                                        'locale' => fn () => $locale,
                                        'sidebarOpen' => $request->cookie('sidebar_state') !== 'false',
                                        'queryMethod' => config()->boolean('demo.query_method'),
                                        'reverb' => [
                                            'key' => Config::string('broadcasting.connections.reverb.key'),
                                            'host' => $reverbHost !== '' ? $reverbHost : $request->getHost(),
                                            'port' => $reverbPort > 0 ? $reverbPort : $request->getPort(),
                                            'scheme' => $reverbScheme !== '' ? $reverbScheme : $request->getScheme(),
                                        ],
                                        'translations' => ! $request->inertia() ? [
                                            $locale => [
                                                'translation' => $this->translationsLoader->loadTranslations($locale),
                                            ],
                                        ] : null,
                                    ];
                                }
                            `}
                        />
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

SharedProps.layout = () => ({
    breadcrumbs: [{ title: 'State Management' }, { title: 'Shared Props' }],
});
