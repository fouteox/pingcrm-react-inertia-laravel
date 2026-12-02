import { Head, Link, router } from '@inertiajs/react';
import { Search, X } from 'lucide-react';
import { useRef, useState, type ReactNode } from 'react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { cn } from '@/lib/utils';
import contacts from '@/wayfinder/routes/contacts';
import organizations from '@/wayfinder/routes/organizations';
import scoutRoutes from '@/wayfinder/routes/scout';
import fr from './scout-example.fr';

type Segment = { text: string; match: boolean };

type IndexedField = 'first_name' | 'last_name' | 'email' | 'organization_name';

type Hit = {
    id: number;
    first_name: string;
    last_name: string;
    email: string | null;
    organization_name: string | null;
    /** Passages que le moteur a trouvés, par champ indexé. Absent côté LIKE. */
    highlights?: Partial<Record<IndexedField, Segment[]>>;
};

type ScoutResults = { available: true; total: number; searchTimeMs: number | null; hits: Hit[] } | { available: false; retryAfter: number };

type DatabaseResults = { total: number; hits: Hit[] };

type ExampleKind = 'typo' | 'organization' | 'full-name' | 'fragment';

type Example = { kind: ExampleKind; query: string; source: string };

type ScoutExampleProps = {
    query: string;
    engine: string;
    scout: ScoutResults | null;
    database: DatabaseResults | null;
    examples: Example[];
};

// Textes anglais des exemples, clés du catalogue français.
const EXAMPLE_CAPTIONS: Record<ExampleKind, string> = {
    typo: 'Two letters swapped in "{{source}}"',
    organization: 'A word from the organization "{{source}}"',
    'full-name': 'First and last name in one query',
    fragment: 'The middle of "{{source}}"',
};

const SEARCHABLE_ARRAY = `
    public function toSearchableArray(): array
    {
        return [
            'id' => (string) $this->id,
            'account_id' => $this->account_id,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'email' => $this->email ?? '',
            'organization_name' => $this->organization->name ?? '',
            'created_at' => $this->created_at->timestamp ?? 0,
        ];
    }
`;

const SCOUT_QUERY = `
    $query = static::search($search, fn (Documents $documents, string $term, array $parameters): array => $documents->search($parameters))
        ->within(SearchGenerations::collection($this, $generation))
        ->where('account_id', $accountId)
        ->where('search_deleted', false)
        ->where('search_revision', '>=', app(SearchIndex::class)->completedRebuildRevision($accountId))
        ->options(['filter_curated_hits' => true]);

    return $this->orderSearch($query)->paginateRaw($perPage, page: $page);
`;

const LIKE_QUERY = `
    #[Scope]
    protected function whereLikeSearch(Builder $query, string $term): void
    {
        $query->where(fn (Builder $columns) => $columns
            ->whereLike('first_name', "%{$term}%")
            ->orWhereLike('last_name', "%{$term}%")
            ->orWhereLike('email', "%{$term}%"));
    }
`;

/** Typesense arrondit à la milliseconde : une recherche plus rapide revient à zéro. */
function formatSearchTime(milliseconds: number): string {
    return milliseconds < 1 ? '< 1 ms' : `${milliseconds} ms`;
}

function Field({ value, segments }: { value: string; segments?: Segment[] }) {
    if (!segments) {
        return value;
    }

    return segments.map((segment, index) =>
        segment.match ? (
            // Les segments d'un extrait n'ont pas d'autre identité que leur rang.
            <mark key={index} className="rounded-sm bg-amber-200 px-0.5 text-inherit dark:bg-amber-500/40">
                {segment.text}
            </mark>
        ) : (
            segment.text
        ),
    );
}

function HitList({ hits }: { hits: Hit[] }) {
    return (
        <ul className="mt-3 divide-y" data-slot="hits">
            {hits.map((hit) => (
                <li key={hit.id} className="py-2 text-sm">
                    <p className="font-medium">
                        <Field value={hit.first_name} segments={hit.highlights?.first_name} />{' '}
                        <Field value={hit.last_name} segments={hit.highlights?.last_name} />
                    </p>
                    <p className="text-xs text-muted-foreground">
                        {hit.organization_name && <Field value={hit.organization_name} segments={hit.highlights?.organization_name} />}
                        {hit.organization_name && hit.email && ' · '}
                        {hit.email && <Field value={hit.email} segments={hit.highlights?.email} />}
                    </p>
                </li>
            ))}
        </ul>
    );
}

function Stat({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-lg font-semibold tabular-nums">{children}</dd>
        </div>
    );
}

export default function ScoutExample({ query, engine, scout, database, examples }: ScoutExampleProps) {
    const { t } = usePageTranslation(fr);
    const [value, setValue] = useState(query);
    const [searching, setSearching] = useState(false);
    const latestVisit = useRef(0);
    const usesTypesense = engine === 'typesense';

    function search(next: string) {
        const visit = ++latestVisit.current;
        const term = next.trim();

        setValue(next);

        // Comme les filtres des listes : chaque frappe lance une visite, et
        // Inertia annule celle qui était encore en vol. Seuls les résultats
        // sont redemandés, les exemples restent ceux du premier chargement.
        router.get(scoutRoutes.index().url, term ? { q: term } : {}, {
            only: ['query', 'scout', 'database'],
            replace: true,
            preserveState: true,
            preserveScroll: true,
            onStart: () => setSearching(true),
            onFinish: () => {
                if (latestVisit.current === visit) {
                    setSearching(false);
                }
            },
        });
    }

    const placeholder = <p className="text-sm text-muted-foreground">{t('Type a query or pick an example to compare the two answers.')}</p>;

    return (
        <>
            <Head title={t('Scout')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Scout" docs="https://laravel.com/docs/13.x/scout" controller="app/Http/Controllers/ScoutExampleController.php">
                    {t(
                        'This page shows the search behind the CRM lists. Each query goes to Laravel Scout and to a plain SQL LIKE, and the two answers sit side by side.',
                    )}
                </FeatureHeader>

                <FeatureCard title={t('Search your contacts')} description={t('Results update as you type.')}>
                    <InputGroup className="max-w-xl">
                        <InputGroupAddon>
                            <Search />
                        </InputGroupAddon>
                        <InputGroupInput
                            type="text"
                            placeholder={t('Search')}
                            aria-label={t('Search')}
                            autoComplete="off"
                            maxLength={100}
                            value={value}
                            onChange={(event) => search(event.target.value)}
                        />
                        {value && (
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton size="icon-sm" aria-label={t('Clear')} onClick={() => search('')}>
                                    <X />
                                </InputGroupButton>
                            </InputGroupAddon>
                        )}
                    </InputGroup>

                    {examples.length > 0 && (
                        <div className="mt-4">
                            <p className="text-sm text-muted-foreground">{t('Examples built from the contacts of your account:')}</p>
                            <ul className="mt-2 grid gap-2 sm:grid-cols-2 xl:grid-cols-4" data-slot="examples">
                                {examples.map((example) => (
                                    <li key={example.kind}>
                                        <button
                                            type="button"
                                            data-example={example.kind}
                                            className="h-full w-full rounded-lg border px-3 py-2 text-left transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                            onClick={() => search(example.query)}
                                        >
                                            <span className="block font-mono text-sm font-semibold">{example.query}</span>
                                            <span className="block text-xs text-muted-foreground">
                                                {t(EXAMPLE_CAPTIONS[example.kind], { source: example.source })}
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </FeatureCard>

                <div className={cn('grid gap-6 lg:grid-cols-2', searching && 'opacity-60 transition-opacity')} aria-busy={searching}>
                    <FeatureCard
                        data-column="scout"
                        title={t('Laravel Scout')}
                        headerAction={<Badge variant="secondary">{engine}</Badge>}
                        description={
                            <Rich text="<code>Contact::search()</code> on the indexed fields <code>first_name</code>, <code>last_name</code>, <code>email</code> and <code>organization_name</code>." />
                        }
                    >
                        {scout === null && placeholder}

                        {scout?.available === false && (
                            <Alert variant="destructive">
                                <AlertDescription>
                                    <p className="font-medium">{t('The search index is unavailable.')}</p>
                                    <p>{t('The LIKE column still answers because it only needs the database.')}</p>
                                    <Button variant="outline" size="sm" className="mt-2" onClick={() => search(value)}>
                                        {t('Try again')}
                                    </Button>
                                </AlertDescription>
                            </Alert>
                        )}

                        {scout?.available && (
                            <>
                                <dl className="flex gap-8">
                                    <Stat label={t('Results')}>
                                        <span data-slot="total">{scout.total}</span>
                                    </Stat>
                                    {scout.searchTimeMs !== null && (
                                        <Stat label={t('Search time')}>
                                            <span data-slot="search-time">{formatSearchTime(scout.searchTimeMs)}</span>
                                        </Stat>
                                    )}
                                </dl>

                                {!usesTypesense && (
                                    <p className="mt-2 text-xs text-muted-foreground">
                                        <Rich
                                            text="This environment runs the <code>{{engine}}</code> driver, which filters the rows in PHP. It reports no search time, highlights nothing and tolerates no typo. Typesense does all three."
                                            values={{ engine }}
                                        />
                                    </p>
                                )}

                                {scout.hits.length > 0 ? (
                                    <HitList hits={scout.hits} />
                                ) : (
                                    <p className="mt-3 text-sm text-muted-foreground">{t('No contact matches "{{query}}".', { query })}</p>
                                )}

                                {scout.total > scout.hits.length && scout.hits.length > 0 && (
                                    <p className="mt-2 text-xs text-muted-foreground">{t('Only the first results are listed.')}</p>
                                )}
                            </>
                        )}
                    </FeatureCard>

                    <FeatureCard
                        data-column="like"
                        title={t('SQL LIKE')}
                        headerAction={<Badge variant="secondary">{t('database')}</Badge>}
                        description={
                            <Rich text="<code>LIKE '%…%'</code> on three columns of the <code>contacts</code> table, <code>first_name</code>, <code>last_name</code> and <code>email</code>." />
                        }
                    >
                        {database === null ? (
                            placeholder
                        ) : (
                            <>
                                <dl className="flex gap-8">
                                    <Stat label={t('Results')}>
                                        <span data-slot="total">{database.total}</span>
                                    </Stat>
                                </dl>

                                {database.hits.length > 0 ? (
                                    <HitList hits={database.hits} />
                                ) : (
                                    <p className="mt-3 text-sm text-muted-foreground">{t('No row contains "{{query}}".', { query })}</p>
                                )}

                                {database.total > database.hits.length && database.hits.length > 0 && (
                                    <p className="mt-2 text-xs text-muted-foreground">{t('Only the first results are listed.')}</p>
                                )}
                            </>
                        )}
                    </FeatureCard>
                </div>

                <FeatureCard infoCard title={t('How it works')}>
                    <div className="space-y-4 text-sm">
                        <ul className="list-inside list-disc space-y-1">
                            <li>
                                <Rich text="<strong>Typo tolerance.</strong> Typesense accepts one typo from four letters and two from seven. A LIKE needs the exact characters." />
                            </li>
                            <li>
                                <Rich text="<strong>A denormalized document.</strong> The organization name is copied into each contact document, so one of its words finds the contacts without a join. The LIKE only sees the columns of its own table." />
                            </li>
                            <li>
                                <Rich text="<strong>Several fields at once.</strong> A first name and a last name typed together match across two fields. A LIKE looks for the whole text inside a single column." />
                            </li>
                            <li>
                                <Rich text="<strong>Where the LIKE wins.</strong> It finds a fragment in the middle of a word, such as the domain of an email address. Typesense matches words and their beginnings." />
                            </li>
                        </ul>

                        <div className="grid gap-4 xl:grid-cols-2">
                            <CodeBlock title="app/Models/Contact.php" code={SEARCHABLE_ARRAY} />
                            <CodeBlock title="app/Models/Contact.php" code={LIKE_QUERY} />
                        </div>
                        <CodeBlock title="app/Models/Concerns/Filterable.php" code={SCOUT_QUERY} />

                        <p>
                            <Rich text="The query only reads the documents of your account, in the active generation of the index. Every write goes through <code>SearchIndex::mutate</code>. One transaction saves the contact, bumps the search revision of the account and queues the indexing job. A worker then writes the document to Typesense, so a change shows up in search a moment after it is saved." />
                        </p>
                        <p>
                            <Rich
                                text="The same search answers the search field of the <contacts>Contacts</contacts> and <organizations>Organizations</organizations> lists."
                                components={{
                                    contacts: <Link href={contacts.index()} className="underline underline-offset-4" />,
                                    organizations: <Link href={organizations.index()} className="underline underline-offset-4" />,
                                }}
                            />
                        </p>
                    </div>
                </FeatureCard>
            </div>
        </>
    );
}

ScoutExample.layout = () => ({
    breadcrumbs: [
        {
            title: 'Scout',
            href: scoutRoutes.index().url,
        },
    ],
});
