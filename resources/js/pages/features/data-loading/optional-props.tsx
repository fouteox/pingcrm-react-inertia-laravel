import { Head, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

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
    const { t } = useTranslation();

    return (
        <>
            <Head title={t('Optional Props')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Optional Props"
                    docs="data-props/partial-reloads#lazy-data-evaluation"
                    controller="app/Http/Controllers/Feature/DataLoadingController.php"
                >
                    Compare regular, optional, and deferred prop loading behaviors.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-3">
                    <FeatureCard title="Regular Prop" description="Always included in the response. Available immediately.">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Status</span>
                                <Badge variant="default">Loaded</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Timestamp</span>
                                <Badge variant="outline" className="font-mono text-xs">
                                    {regularData.timestamp}
                                </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{regularData.message}</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Optional Prop"
                        description={
                            <>
                                <code className="text-xs">Inertia::optional()</code>. Only loaded when explicitly requested via partial reload.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Status</span>
                                <Badge variant={optionalData ? 'default' : 'secondary'}>{optionalData ? 'Loaded' : 'Not loaded'}</Badge>
                            </div>
                            {optionalData ? (
                                <>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Generated At</span>
                                        <Badge variant="outline" className="font-mono text-xs">
                                            {optionalData.generatedAt}
                                        </Badge>
                                    </div>
                                    <div className="space-y-1">
                                        <span className="text-sm font-medium">Contacts</span>
                                        {optionalData.contacts.map((contact) => (
                                            <div key={contact.id} className="rounded bg-muted px-2 py-1 text-xs">
                                                {contact.name}
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <p className="text-xs text-muted-foreground">Click &quot;Load Optional Data&quot; to fetch this prop.</p>
                            )}
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Deferred Prop"
                        description={
                            <>
                                <code className="text-xs">Inertia::defer()</code>. Automatically loaded after the initial page render.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Status</span>
                                <Badge variant={deferredData ? 'default' : 'secondary'}>{deferredData ? 'Loaded' : 'Loading...'}</Badge>
                            </div>
                            {deferredData ? (
                                <>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Generated At</span>
                                        <Badge variant="outline" className="font-mono text-xs">
                                            {deferredData.generatedAt}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Total Contacts</span>
                                        <Badge variant="secondary">{deferredData.totalContacts}</Badge>
                                    </div>
                                </>
                            ) : (
                                <p className="text-xs text-muted-foreground">Automatically loads after the initial page render...</p>
                            )}
                        </div>
                    </FeatureCard>
                </div>

                <FeatureCard title="Controls" description="Trigger different reload strategies to see how each prop type behaves.">
                    <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                            <Button onClick={() => router.reload({ only: ['optionalData'] })}>Load Optional Data</Button>
                            <Button variant="outline" onClick={() => router.reload({ only: ['regularData'] })}>
                                Reload Regular Only
                            </Button>
                            <Button variant="outline" onClick={() => router.reload()}>
                                Reload All
                            </Button>
                        </div>

                        <div className="rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                            <p>
                                <strong>Key Differences:</strong>
                            </p>
                            <ul className="mt-1 list-inside list-disc space-y-1">
                                <li>
                                    <strong>Regular</strong>: always resolved on full visits. Excluded from partial reloads unless explicitly
                                    requested.
                                </li>
                                <li>
                                    <strong>Optional</strong>: never resolved unless explicitly requested with{' '}
                                    <code>only: [&apos;optionalData&apos;]</code>.
                                </li>
                                <li>
                                    <strong>Deferred</strong>: not included on initial load, but automatically fetched client-side after render.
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
