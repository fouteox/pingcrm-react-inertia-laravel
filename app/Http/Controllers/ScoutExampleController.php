<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Exceptions\SearchIndexUnavailable;
use App\Models\Contact;
use App\Models\User;
use App\Support\ScoutExampleQueries;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\Request;
use Illuminate\Routing\Attributes\Controllers\Authorize;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Rend visible la recherche des listes du CRM : la même requête part vers
 * Scout et vers un LIKE, et la page affiche les deux réponses côte à côte.
 */
final class ScoutExampleController extends Controller
{
    private const int RESULTS_PER_COLUMN = 8;

    private const int MAX_QUERY_LENGTH = 100;

    #[Authorize('viewAny', Contact::class)]
    public function index(Request $request, #[CurrentUser] User $authenticatedUser, ScoutExampleQueries $examples): Response
    {
        $accountId = $authenticatedUser->account_id;
        $query = is_string($request->query('q')) ? mb_substr(mb_trim(mb_scrub($request->query('q'))), 0, self::MAX_QUERY_LENGTH) : '';

        return Inertia::render('scout-example', [
            'query' => $query,
            'engine' => config()->string('scout.driver'),
            'scout' => $query === '' ? null : $this->scoutResults($query, $accountId),
            'database' => $query === '' ? null : $this->likeResults($query, $accountId),
            // Calculées au chargement de la page seulement : les rechargements
            // partiels de la frappe ne les demandent pas.
            'examples' => fn (): array => $examples->for($accountId),
        ]);
    }

    /**
     * Un index indisponible ne remplace pas la page entière comme dans les
     * listes : la colonne Scout le dit, la colonne LIKE continue de répondre.
     *
     * @return array{available: true, total: int, searchTimeMs: int|null, hits: array<int, array<string, mixed>>}|array{available: false, retryAfter: int}
     */
    private function scoutResults(string $query, int $accountId): array
    {
        try {
            $insights = Contact::searchWithInsights($query, $accountId, self::RESULTS_PER_COLUMN);
        } catch (SearchIndexUnavailable $exception) {
            return ['available' => false, 'retryAfter' => (int) $exception->getHeaders()['Retry-After']];
        }

        return [
            'available' => true,
            'total' => $insights->total,
            'searchTimeMs' => $insights->searchTimeMs,
            'hits' => $insights->models->map(fn (Contact $contact): array => [
                ...$this->hit($contact),
                // Un objet même vide : un tableau PHP vide deviendrait une liste JSON.
                'highlights' => (object) ($insights->highlights[$contact->id] ?? []),
            ])->all(),
        ];
    }

    /**
     * @return array{total: int, hits: array<int, array<string, mixed>>}
     */
    private function likeResults(string $query, int $accountId): array
    {
        $matches = Contact::query()->where('account_id', $accountId)->whereLikeSearch($query);

        return [
            'total' => $matches->count(),
            'hits' => $matches->with('organization')->orderByName()->limit(self::RESULTS_PER_COLUMN)->get()
                ->map($this->hit(...))->all(),
        ];
    }

    /**
     * @return array{id: int, first_name: string, last_name: string, email: string|null, organization_name: string|null}
     */
    private function hit(Contact $contact): array
    {
        return [
            'id' => $contact->id,
            'first_name' => $contact->first_name,
            'last_name' => $contact->last_name,
            'email' => $contact->email,
            'organization_name' => $contact->organization?->name,
        ];
    }
}
