import { Deferred, Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { queryVisits } from '@/wayfinder/routes/features/navigation';
import fr from './query-visits.fr';

type Filters = {
    search: string;
    organizations: number[];
    favorites: boolean;
};

type QueryVisitsPageProps = {
    filters: Filters;
    organizations: Array<{ id: number; name: string }>;
    contacts: Array<{
        id: number;
        name: string;
        organization: string | null;
        isFavorite: boolean;
    }>;
    matches?: number;
    lastRequest: {
        method: string;
        body: string | null;
        at: string;
    };
};

export default function QueryVisits({ filters, organizations, contacts, matches, lastRequest }: QueryVisitsPageProps) {
    const { t } = usePageTranslation(fr);
    const page = usePage();

    const form = useForm(filters);

    // Une visite QUERY conserve l'état de la page : quand le serveur renvoie de nouveaux filtres,
    // les champs se réalignent pendant le rendu, sans effet ni rendu intermédiaire désynchronisé.
    const [appliedFilters, setAppliedFilters] = useState(filters);

    if (appliedFilters !== filters) {
        setAppliedFilters(filters);
        form.setData(filters);
    }

    const formattedBody = lastRequest.body ? JSON.stringify(JSON.parse(lastRequest.body), null, 2) : null;

    function toggleOrganization(id: number) {
        form.setData(
            'organizations',
            form.data.organizations.includes(id)
                ? form.data.organizations.filter((organization) => organization !== id)
                : [...form.data.organizations, id],
        );
    }

    function search(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        form.query(queryVisits.url(), { preserveScroll: true });
    }

    function reloadResults() {
        router.reload({ only: ['contacts', 'matches', 'lastRequest'] });
    }

    return (
        <>
            <Head title={t('QUERY Visits')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="QUERY Visits"
                    docs="the-basics/manual-visits"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    <Rich text="The HTTP <code>QUERY</code> method is safe and repeatable like <code>GET</code>, but sends its data in the request body. A good fit for searches and filters that don't fit in a query string. Laravel supports <code>QUERY</code> routes as of version 13.35." />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                    <FeatureCard
                        title={t('Filters')}
                        badge="v3.10"
                        description={<Rich text="Submitted with <code>form.query()</code>. The URL stays the same and no history entry is added." />}
                    >
                        <form className="space-y-4" onSubmit={search}>
                            <div className="space-y-2">
                                <p className="text-sm font-medium">{t('Saved search')}</p>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    render={<Link href={queryVisits.url()} method="query" data={{ favorites: true }} preserveScroll />}
                                >
                                    {t('Favorite contacts')}
                                </Button>
                                <p className="text-xs text-muted-foreground">
                                    <Rich
                                        text={'A <plain>&lt;Link method="query"&gt;</plain> sends its <plain>data</plain> as the request body too.'}
                                        components={{ plain: <code /> }}
                                    />
                                </p>
                            </div>

                            <div className="space-y-2 border-t border-black/5 pt-4 dark:border-white/5">
                                <Label htmlFor="query-search">{t('Search')}</Label>
                                <Input
                                    id="query-search"
                                    value={form.data.search}
                                    onChange={(event) => form.setData('search', event.target.value)}
                                    placeholder={t('Name or email')}
                                />
                            </div>

                            <div className="space-y-2">
                                <p className="text-sm font-medium">{t('Organizations')}</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {organizations.map((organization) => (
                                        <Button
                                            key={organization.id}
                                            type="button"
                                            size="sm"
                                            className="h-7 px-2 text-xs"
                                            variant={form.data.organizations.includes(organization.id) ? 'default' : 'outline'}
                                            onClick={() => toggleOrganization(organization.id)}
                                        >
                                            {organization.name}
                                        </Button>
                                    ))}
                                </div>
                            </div>

                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    checked={form.data.favorites}
                                    onChange={(event) => form.setData('favorites', event.target.checked)}
                                    className="size-4 rounded border"
                                />
                                {t('Favorites only')}
                            </label>

                            <div className="flex flex-wrap items-center gap-2">
                                <Button type="submit" size="sm" disabled={form.processing}>
                                    {t('Search')}
                                </Button>
                                <Button variant="outline" size="sm" nativeButton={false} render={<Link href={queryVisits()} />}>
                                    {t('Clear')}
                                </Button>
                            </div>
                        </form>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('Last Request')} description={t('What the server received for the latest request.')}>
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm">
                                <Badge data-test="request-method">{lastRequest.method}</Badge>
                                <code className="text-xs">{page.url}</code>
                                <span className="ml-auto font-mono text-xs text-muted-foreground">{lastRequest.at}</span>
                            </div>
                            {formattedBody ? (
                                <div data-test="request-body">
                                    <CodeBlock title={t('Request body:')} code={formattedBody} />
                                </div>
                            ) : (
                                <p className="text-xs text-muted-foreground">{t('No request body. Submit the filters to make a QUERY visit.')}</p>
                            )}
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        className="lg:col-span-2"
                        title={t('Results')}
                        headerAction={
                            <Button variant="outline" size="sm" onClick={reloadResults}>
                                {t('Reload Results')}
                            </Button>
                        }
                        description={t(
                            'A page rendered by a QUERY visit remembers its body. Reloading the results and loading the deferred match count send the same filters again.',
                        )}
                    >
                        <div className="space-y-3">
                            <p className="text-sm">
                                {t('Matches:')}{' '}
                                <Deferred data="matches" fallback={<span className="text-muted-foreground">{t('Counting...')}</span>}>
                                    <strong data-test="matches">{matches}</strong>
                                </Deferred>
                            </p>
                            {contacts.length > 0 ? (
                                <div className="divide-y divide-black/5 rounded-lg border border-black/5 dark:divide-white/5 dark:border-white/5">
                                    {contacts.map((contact) => (
                                        <div key={contact.id} className="flex items-center justify-between px-3 py-2 text-sm" data-test="contact">
                                            <span>
                                                {contact.name} {contact.isFavorite && <span className="text-amber-500">★</span>}
                                            </span>
                                            <span className="text-xs text-muted-foreground">{contact.organization ?? t('No organization')}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">{t('No contacts match these filters.')}</p>
                            )}
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

QueryVisits.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'QUERY Visits' }],
});
