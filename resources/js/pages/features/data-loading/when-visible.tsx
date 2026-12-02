import { Head, WhenVisible as WhenVisibleComponent } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';

type WhenVisiblePageProps = {
    section1?: Array<{ id: number; name: string }>;
    section2?: { totalContacts: number; generated: string };
    section3?: Array<{ id: number; name: string }>;
};

function RowsSkeleton({ rows }: { rows: number }) {
    return (
        <div className="space-y-2">
            {Array.from({ length: rows }, (_, index) => index).map((row) => (
                <div key={row} className="h-8 animate-pulse rounded bg-muted" />
            ))}
        </div>
    );
}

/** Zone vide qui repousse la section suivante hors de l'écran, pour forcer le défilement. */
function Spacer({ children }: { children: ReactNode }) {
    return (
        <div className="flex h-[75vh] items-center justify-center rounded-lg bg-gradient-to-b from-transparent to-muted/50">
            <p className="animate-bounce text-sm text-muted-foreground">{children}</p>
        </div>
    );
}

export default function WhenVisible({ section1, section2, section3 }: WhenVisiblePageProps) {
    const { t } = useTranslation();

    return (
        <>
            <Head title={t('When Visible')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="When Visible"
                    docs="data-props/load-when-visible"
                    controller="app/Http/Controllers/Feature/DataLoadingController.php"
                >
                    Viewport-triggered data loading using <code className="text-xs">Inertia::optional()</code> +{' '}
                    <code className="text-xs">&lt;WhenVisible&gt;</code>.
                </FeatureHeader>

                <FeatureCard
                    title="How It Works"
                    description={
                        <>
                            Each section below uses <code className="text-xs">Inertia::optional()</code> on the server and{' '}
                            <code className="text-xs">&lt;WhenVisible&gt;</code> on the client. Data is only fetched when the component scrolls into
                            the viewport.
                        </>
                    }
                >
                    <p className="text-sm text-muted-foreground">Scroll down to trigger each section. Each has a simulated server delay.</p>
                </FeatureCard>

                <Spacer>&#8595; Scroll down to trigger lazy loading</Spacer>

                <FeatureCard title="Recent Contacts">
                    <WhenVisibleComponent data="section1" fallback={<RowsSkeleton rows={3} />}>
                        <div className="space-y-2">
                            {section1?.map((contact) => (
                                <div key={contact.id} className="flex items-center justify-between rounded bg-muted/50 px-3 py-2 text-sm">
                                    <span>{contact.name}</span>
                                    <Badge variant="outline" className="text-xs">
                                        #{contact.id}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </WhenVisibleComponent>
                </FeatureCard>

                <Spacer>&#8595; Keep scrolling</Spacer>

                <FeatureCard
                    title="Statistics"
                    description={
                        <>
                            Loaded with <code className="text-xs">{'buffer={200}'}</code>. Starts loading 200px before visible.
                        </>
                    }
                >
                    <WhenVisibleComponent
                        data="section2"
                        buffer={200}
                        fallback={
                            <div className="flex gap-4">
                                <div className="h-8 w-32 animate-pulse rounded bg-muted" />
                                <div className="h-8 w-48 animate-pulse rounded bg-muted" />
                            </div>
                        }
                    >
                        <div className="flex flex-wrap gap-3">
                            <Badge variant="secondary">Total Contacts: {section2?.totalContacts}</Badge>
                            <Badge variant="secondary">Generated: {section2?.generated}</Badge>
                        </div>
                    </WhenVisibleComponent>
                </FeatureCard>

                <Spacer>&#8595; Almost there</Spacer>

                <FeatureCard title="Favorite Contacts">
                    <WhenVisibleComponent data="section3" fallback={<RowsSkeleton rows={5} />}>
                        {section3?.length ? (
                            <div className="space-y-2">
                                {section3.map((contact) => (
                                    <div key={contact.id} className="flex items-center justify-between rounded bg-muted/50 px-3 py-2 text-sm">
                                        <span>{contact.name}</span>
                                        <span className="text-yellow-500">&#9733;</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground">No favorite contacts found.</p>
                        )}
                    </WhenVisibleComponent>
                </FeatureCard>
            </div>
        </>
    );
}

WhenVisible.layout = () => ({
    breadcrumbs: [{ title: 'Data Loading' }, { title: 'When Visible' }],
});
