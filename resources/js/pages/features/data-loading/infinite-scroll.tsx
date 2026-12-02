import { Head, InfiniteScroll as InfiniteScrollComponent, router } from '@inertiajs/react';
import { useState } from 'react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import fr from './infinite-scroll.fr';

type ShowcaseContact = {
    id: number;
    first_name: string;
    last_name: string;
    email: string | null;
    organization: { id: number; name: string } | null;
    is_favorite: boolean;
};

type InfiniteScrollPageProps = {
    contacts: { data: ShowcaseContact[] };
};

type ScrollMode = 'auto' | 'manual' | 'manual-after' | 'reset';

const scrollModes: { value: ScrollMode; label: string }[] = [
    { value: 'auto', label: 'Auto (default)' },
    { value: 'manual', label: 'Manual' },
    { value: 'manual-after', label: 'Manual After 2 Pages' },
    { value: 'reset', label: 'Reset on Filter' },
];

/** Les lignes restent des enfants directs de `<InfiniteScroll>`, qui observe ses enfants pour suivre les pages. */
function ContactRows({ contacts }: { contacts: ShowcaseContact[] }) {
    return contacts.map((contact) => (
        <div key={contact.id} className="flex items-center justify-between rounded border border-black/10 px-3 py-2 dark:border-white/10">
            <div>
                <p className="text-sm font-medium">
                    {contact.first_name} {contact.last_name}
                </p>
                <p className="text-xs text-muted-foreground">{contact.email}</p>
            </div>
            <div className="flex items-center gap-2">
                {contact.organization && (
                    <Badge variant="outline" className="text-xs">
                        {contact.organization.name}
                    </Badge>
                )}
                {contact.is_favorite && <span className="text-yellow-500">&#9733;</span>}
            </div>
        </div>
    ));
}

function LoadingMore() {
    const { t } = usePageTranslation(fr);

    return <div className="py-3 text-center text-sm text-muted-foreground">{t('Loading more contacts...')}</div>;
}

function LoadMoreButton({ loading, fetch }: { loading: boolean; fetch: () => void }) {
    const { t } = usePageTranslation(fr);

    return (
        <div className="pt-3 text-center">
            <Button variant="outline" disabled={loading} onClick={() => fetch()}>
                {loading ? t('Loading...') : t('Load More')}
            </Button>
        </div>
    );
}

export default function InfiniteScroll({ contacts }: InfiniteScrollPageProps) {
    const { t } = usePageTranslation(fr);
    const [mode, setMode] = useState<ScrollMode>('auto');
    const [favoritesOnly, setFavoritesOnly] = useState(false);

    function applyFilter(favorites: boolean) {
        setFavoritesOnly(favorites);

        router.reload({
            data: { favorites: favorites ? '1' : '0' },
            only: ['contacts'],
            reset: ['contacts'],
        });
    }

    return (
        <>
            <Head title={t('Infinite Scroll')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Infinite Scroll"
                    docs="data-props/infinite-scroll"
                    controller="app/Http/Controllers/Feature/DataLoadingController.php"
                >
                    <Rich text="Auto, manual, and manual-after modes using <code>Inertia::scroll()</code> with pagination." />
                </FeatureHeader>

                <FeatureCard title={t('Scroll Mode')} description={t('Switch between InfiniteScroll modes. The list below updates accordingly.')}>
                    <div className="flex flex-wrap gap-2">
                        {scrollModes.map((scrollMode) => (
                            <Button
                                key={scrollMode.value}
                                variant={mode === scrollMode.value ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setMode(scrollMode.value)}
                            >
                                {t(scrollMode.label)}
                            </Button>
                        ))}
                    </div>
                </FeatureCard>

                {mode === 'auto' && (
                    <FeatureCard
                        title={t('Auto Mode')}
                        description={t(
                            'Loads more items automatically as you scroll near the bottom. The buffer (200px) triggers loading before you reach the end for a smoother experience.',
                        )}
                    >
                        <InfiniteScrollComponent data="contacts" className="space-y-2" buffer={200} preserveUrl loading={<LoadingMore />}>
                            <ContactRows contacts={contacts.data} />
                        </InfiniteScrollComponent>
                    </FeatureCard>
                )}

                {mode === 'manual' && (
                    <FeatureCard title={t('Manual Mode')} description={t('Click the button to load more items. No automatic loading.')}>
                        <InfiniteScrollComponent
                            data="contacts"
                            className="space-y-2"
                            manual
                            preserveUrl
                            next={({ loading, fetch, hasMore }) =>
                                hasMore ? (
                                    <LoadMoreButton loading={loading} fetch={fetch} />
                                ) : (
                                    <p className="pt-3 text-center text-sm text-muted-foreground">{t('No more contacts.')}</p>
                                )
                            }
                        >
                            <ContactRows contacts={contacts.data} />
                        </InfiniteScrollComponent>
                    </FeatureCard>
                )}

                {mode === 'manual-after' && (
                    <FeatureCard
                        title={t('Manual After 2 Pages')}
                        description={t('Auto-loads for the first 2 pages, then switches to a manual button.')}
                    >
                        <InfiniteScrollComponent
                            data="contacts"
                            className="space-y-2"
                            manualAfter={2}
                            preserveUrl
                            loading={<LoadingMore />}
                            next={({ loading, fetch, hasMore, manualMode }) =>
                                manualMode && hasMore ? <LoadMoreButton loading={loading} fetch={fetch} /> : null
                            }
                        >
                            <ContactRows contacts={contacts.data} />
                        </InfiniteScrollComponent>
                    </FeatureCard>
                )}

                {mode === 'reset' && (
                    <FeatureCard
                        title={t('Reset on Filter Change')}
                        description={<Rich text="Use <code>reset: ['contacts']</code> to clear loaded pages when filters change." />}
                    >
                        <div className="mb-4 flex items-center gap-2 rounded-md bg-muted p-3">
                            <input
                                id="favorites-filter"
                                type="checkbox"
                                checked={favoritesOnly}
                                onChange={(event) => applyFilter(event.target.checked)}
                                className="size-4 rounded border"
                            />
                            <label htmlFor="favorites-filter" className="text-sm">
                                {t('Show favorites only')}
                            </label>
                        </div>

                        <InfiniteScrollComponent data="contacts" className="space-y-2" preserveUrl loading={<LoadingMore />}>
                            <ContactRows contacts={contacts.data} />
                        </InfiniteScrollComponent>

                        <div className="mt-4 space-y-2">
                            <CodeBlock
                                title={t('Code')}
                                code={`
                                    router.reload({
                                      data: { favorites: '1' },
                                      only: ['contacts'],
                                      reset: ['contacts'], // Clears loaded pages
                                    })
                                `}
                            />
                            <p className="text-sm text-muted-foreground">
                                <Rich
                                    text="Without <plain>reset</plain>, new filtered results would merge with stale pages."
                                    components={{ plain: <code /> }}
                                />
                            </p>
                        </div>
                    </FeatureCard>
                )}
            </div>
        </>
    );
}

InfiniteScroll.layout = () => ({
    breadcrumbs: [{ title: 'Data Loading' }, { title: 'Infinite Scroll' }],
});
