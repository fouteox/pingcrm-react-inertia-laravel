<?php

declare(strict_types=1);

namespace App\Models\Concerns;

use App\Data\SearchInsights;
use App\Enums\TrashedFilter;
use App\Exceptions\SearchIndexUnavailable;
use App\Services\SearchGenerations;
use App\Services\SearchIndex;
use Illuminate\Contracts\Pagination\LengthAwarePaginator as PaginatorContract;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection as EloquentCollection;
use Illuminate\Pagination\LengthAwarePaginator;
use Laravel\Scout\Builder as SearchBuilder;
use Laravel\Scout\Engines\TypesenseEngine;
use Laravel\Scout\Searchable;
use Psr\Http\Client\ClientExceptionInterface;
use Typesense\Documents;
use Typesense\Exceptions\ObjectNotFound;
use Typesense\Exceptions\TypesenseClientError;

/**
 * @mixin Searchable
 */
trait Filterable
{
    /**
     * @param  array{search?: string, trashed?: string}  $filters
     * @return PaginatorContract<int, self>
     */
    public static function paginateFiltered(array $filters, int $accountId): PaginatorContract
    {
        $model = new self;
        $search = $filters['search'] ?? null;
        $databaseQuery = $model->newQuery()->where('account_id', $accountId);
        $model->applyFilters($databaseQuery, $filters);

        if ($search === null) {
            return $databaseQuery->with($model->searchRelations())->orderByName()->paginate();
        }

        if ($model->searchableUsing() instanceof TypesenseEngine) {
            return $model->paginateTypesense($databaseQuery, $search, $filters, $accountId);
        }

        return $model->paginateEngine($search, $filters, $accountId);
    }

    /**
     * La recherche des listes, avec ce que le moteur dit de sa réponse. Elle
     * interroge la même génération d'index que paginateFiltered, avec les
     * mêmes filtres de compte et de révision, et ne rend que la première page.
     *
     * @return SearchInsights<self>
     */
    public static function searchWithInsights(string $search, int $accountId, int $perPage): SearchInsights
    {
        $model = new self;

        if (! $model->searchableUsing() instanceof TypesenseEngine) {
            $paginator = $model->paginateEngine($search, [], $accountId, $perPage, page: 1);

            return new SearchInsights($model->newCollection($paginator->items()), $paginator->total());
        }

        $results = $model->searchTypesense($search, [], $accountId, $perPage, page: 1);
        /** @var array{found?: int, search_time_ms?: int, hits?: list<array{document: array{id: string}, highlight?: array<string, array{snippet?: string}>}>} $response */
        $response = $results->items();
        $highlights = [];

        foreach ($response['hits'] ?? [] as $hit) {
            $highlights[(int) $hit['document']['id']] = array_map(
                fn (array $field): array => self::highlightSegments($field['snippet'] ?? ''),
                $hit['highlight'] ?? [],
            );
        }

        return new SearchInsights(
            $model->typesenseModels($model->newQuery()->where('account_id', $accountId), $results),
            (int) ($response['found'] ?? 0),
            $response['search_time_ms'] ?? null,
            $highlights,
        );
    }

    /** @param Builder<self> $query */
    #[Scope]
    protected function orderByName(Builder $query): void
    {
        foreach ($this->nameOrderColumns() as $column) {
            $query->orderBy($column);
        }

        $query->orderBy($this->getKeyName());
    }

    /**
     * @return list<string>
     */
    protected function nameOrderColumns(): array
    {
        return ['last_name', 'first_name'];
    }

    /**
     * @return list<string>
     */
    protected function searchRelations(): array
    {
        return [];
    }

    /**
     * Découpe un extrait de Typesense en segments, pour que la page les
     * affiche comme du texte et jamais comme du HTML. Scout fixe les balises
     * de surlignage à <mark>.
     *
     * @return list<array{text: string, match: bool}>
     */
    private static function highlightSegments(string $snippet): array
    {
        $segments = [];

        foreach (preg_split('~<mark>(.*?)</mark>~s', $snippet, flags: PREG_SPLIT_DELIM_CAPTURE) ?: [] as $index => $text) {
            if ($text !== '') {
                $segments[] = ['text' => $text, 'match' => $index % 2 === 1];
            }
        }

        return $segments;
    }

    /**
     * @param  array{search?: string, trashed?: string}  $filters
     * @return PaginatorContract<int, self>
     */
    private function paginateEngine(string $search, array $filters, int $accountId, ?int $perPage = null, ?int $page = null): PaginatorContract
    {
        $query = static::search($search)->where('account_id', $accountId);
        $this->applyFilters($query, $filters);

        $paginator = $this->orderSearch($query, orderByKey: true)->paginate($perPage, page: $page)->appends(['query' => null]);
        $this->newCollection($paginator->items())->loadMissing($this->searchRelations());

        return $paginator;
    }

    /**
     * @param  Builder<self>  $databaseQuery
     * @param  array{search?: string, trashed?: string}  $filters
     * @return LengthAwarePaginator<int, self>
     */
    private function paginateTypesense(Builder $databaseQuery, string $search, array $filters, int $accountId): LengthAwarePaginator
    {
        $results = $this->searchTypesense($search, $filters, $accountId);

        return new LengthAwarePaginator($this->typesenseModels($databaseQuery, $results), $results->total(), $results->perPage(), $results->currentPage(), [
            'path' => $results->path(),
        ]);
    }

    /**
     * Interroge la génération active et rend la réponse brute de Typesense,
     * que paginateRaw range telle quelle dans les éléments du paginateur.
     *
     * @param  array{search?: string, trashed?: string}  $filters
     * @return PaginatorContract<array-key, mixed>
     */
    private function searchTypesense(string $search, array $filters, int $accountId, ?int $perPage = null, ?int $page = null, bool $retryOnGenerationChange = true): PaginatorContract
    {
        $generation = app(SearchGenerations::class)->activeGeneration();
        $query = static::search($search, fn (Documents $documents, string $term, array $parameters): array => $documents->search($parameters))
            ->within(SearchGenerations::collection($this, $generation))
            ->where('account_id', $accountId)
            ->where('search_deleted', false)
            ->where('search_revision', '>=', app(SearchIndex::class)->completedRebuildRevision($accountId))
            ->options(['filter_curated_hits' => true]);
        $this->applyFilters($query, $filters);

        try {
            return $this->orderSearch($query)->paginateRaw($perPage, page: $page);
        } catch (ObjectNotFound $exception) {
            if ($retryOnGenerationChange && $generation !== app(SearchGenerations::class)->activeGeneration()) {
                return $this->searchTypesense($search, $filters, $accountId, $perPage, $page, retryOnGenerationChange: false);
            }

            throw new SearchIndexUnavailable($exception);
        } catch (TypesenseClientError|ClientExceptionInterface $exception) {
            throw new SearchIndexUnavailable($exception);
        }
    }

    /**
     * Les modèles des résultats bruts, relus en base et rangés dans l'ordre du moteur.
     *
     * @param  Builder<self>  $databaseQuery
     * @param  PaginatorContract<array-key, mixed>  $results
     * @return EloquentCollection<int, self>
     */
    private function typesenseModels(Builder $databaseQuery, PaginatorContract $results): EloquentCollection
    {
        $ids = $this->searchableUsing()->mapIds($results->items())->all();
        $positions = array_flip($ids);

        return $databaseQuery->whereKey($ids)->with($this->searchRelations())->get()
            ->sortBy(fn (self $model): int => $positions[$model->getScoutKey()])->values();
    }

    /**
     * @param  SearchBuilder<self>  $query
     * @return SearchBuilder<self>
     */
    private function orderSearch(SearchBuilder $query, bool $orderByKey = false): SearchBuilder
    {
        foreach ($this->nameOrderColumns() as $column) {
            $query->orderBy($column);
        }

        if ($orderByKey) {
            $query->orderBy($this->getKeyName());
        }

        return $query;
    }

    /**
     * @param  array{search?: string, trashed?: string}  $filters
     * @param  Builder<self>|SearchBuilder<self>  $query
     */
    private function applyFilters(Builder|SearchBuilder $query, array $filters): void
    {
        $trashed = TrashedFilter::tryFrom($filters['trashed'] ?? '');

        if ($trashed === TrashedFilter::With) {
            $query->withTrashed();
        } elseif ($trashed === TrashedFilter::Only) {
            $query->onlyTrashed();
        }
    }
}
