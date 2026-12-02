import { Head, router } from '@inertiajs/react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import fr from './optional-props.fr';

type OptionalPropsPageProps = {
    regularData: {
        timestamp: string;
        message: string;
    };
    optionalData?: {
        generatedAt: string;
        contacts: Array<{ id: number; name: string }>;
    };
    deferredData?: {
        generatedAt: string;
        totalContacts: number;
    };
};

export default function OptionalProps({ regularData, optionalData, deferredData }: OptionalPropsPageProps) {
    const { t } = usePageTranslation(fr);

    return (
        <>
            <Head title={t('Optional Props')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Optional Props"
                    docs="data-props/partial-reloads#lazy-data-evaluation"
                    controller="app/Http/Controllers/Feature/DataLoadingController.php"
                >
                    {t('Compare regular, optional, and deferred prop loading behaviors.')}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-3">
                    <FeatureCard title={t('Regular Prop')} description={t('Always included in the response. Available immediately.')}>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Status')}</span>
                                <Badge variant="default">{t('Loaded')}</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Timestamp')}</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {regularData.timestamp}
                                </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{regularData.message}</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Optional Prop')}
                        description={<Rich text="<code>Inertia::optional()</code>. Only loaded when explicitly requested via partial reload." />}
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Status')}</span>
                                <Badge variant={optionalData ? 'default' : 'secondary'}>{optionalData ? t('Loaded') : t('Not loaded')}</Badge>
                            </div>
                            {optionalData ? (
                                <>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">{t('Generated At')}</span>
                                        <Badge variant="outline" className="font-mono text-xs">
                                            {optionalData.generatedAt}
                                        </Badge>
                                    </div>
                                    <div className="space-y-1">
                                        <span className="text-sm font-medium">{t('Contacts')}</span>
                                        {optionalData.contacts.map((contact) => (
                                            <div key={contact.id} className="rounded bg-muted px-2 py-1 text-xs">
                                                {contact.name}
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <p className="text-xs text-muted-foreground">{t('Click "Load Optional Data" to fetch this prop.')}</p>
                            )}
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Deferred Prop')}
                        description={<Rich text="<code>Inertia::defer()</code>. Automatically loaded after the initial page render." />}
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{t('Status')}</span>
                                <Badge variant={deferredData ? 'default' : 'secondary'}>{deferredData ? t('Loaded') : t('Loading...')}</Badge>
                            </div>
                            {deferredData ? (
                                <>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">{t('Generated At')}</span>
                                        <Badge variant="outline" className="font-mono text-xs">
                                            {deferredData.generatedAt}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">{t('Total Contacts')}</span>
                                        <Badge variant="secondary">{deferredData.totalContacts}</Badge>
                                    </div>
                                </>
                            ) : (
                                <p className="text-xs text-muted-foreground">{t('Automatically loads after the initial page render...')}</p>
                            )}
                        </div>
                    </FeatureCard>
                </div>

                <FeatureCard title={t('Controls')} description={t('Trigger different reload strategies to see how each prop type behaves.')}>
                    <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                            <Button onClick={() => router.reload({ only: ['optionalData'] })}>{t('Load Optional Data')}</Button>
                            <Button variant="outline" onClick={() => router.reload({ only: ['regularData'] })}>
                                {t('Reload Regular Only')}
                            </Button>
                            <Button variant="outline" onClick={() => router.reload()}>
                                {t('Reload All')}
                            </Button>
                        </div>

                        <div className="rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                            <p>
                                <strong>{t('Key Differences:')}</strong>
                            </p>
                            <ul className="mt-1 list-inside list-disc space-y-1">
                                <li>
                                    <Rich text="<strong>Regular</strong>: always resolved on full visits. Excluded from partial reloads unless explicitly requested." />
                                </li>
                                <li>
                                    <Rich
                                        text="<strong>Optional</strong>: never resolved unless explicitly requested with <plain>only: ['optionalData']</plain>."
                                        components={{ plain: <code /> }}
                                    />
                                </li>
                                <li>
                                    <Rich text="<strong>Deferred</strong>: not included on initial load, but automatically fetched client-side after render." />
                                </li>
                            </ul>
                        </div>
                    </div>
                </FeatureCard>
            </div>
        </>
    );
}

OptionalProps.layout = () => ({
    breadcrumbs: [{ title: 'Data Loading' }, { title: 'Optional Props' }],
});
