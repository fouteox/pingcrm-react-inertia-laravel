<?php

declare(strict_types=1);

namespace App\Http\Controllers\Feature;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use App\Models\Organization;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Sleep;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

final class NavigationController extends Controller
{
    /**
     * Destination de la démonstration de redirection externe.
     */
    public const string EXTERNAL_URL = 'https://inertiajs.com';

    public function links(): Response
    {
        return Inertia::render('features/navigation/links', [
            'timestamp' => now()->toDateTimeString(),
        ]);
    }

    public function linksAction(Request $request): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.navigation.method_received', [
            'method' => mb_strtoupper($request->method()),
            'time' => now()->toTimeString(),
        ]))->back();
    }

    public function preserveState(): Response
    {
        return Inertia::render('features/navigation/preserve-state', [
            'serverCounter' => random_int(1, 1000),
            'timestamp' => now()->toDateTimeString(),
        ]);
    }

    public function preserveScroll(): Response
    {
        return Inertia::render('features/navigation/preserve-scroll', [
            'timestamp' => now()->toDateTimeString(),
        ]);
    }

    public function viewTransitions(): Response
    {
        return Inertia::render('features/navigation/view-transitions');
    }

    public function historyManagement(Request $request): Response
    {
        return Inertia::render('features/navigation/history-management', [
            'visit' => $request->integer('visit'),
            'timestamp' => now()->toDateTimeString(),
        ]);
    }

    public function historyAction(): RedirectResponse
    {
        return to_route('features.navigation.history-management');
    }

    public function asyncRequests(Request $request): Response
    {
        if ($request->inertia()) {
            Sleep::for(1)->second();
        }

        return Inertia::render('features/navigation/async-requests', [
            'timestamp' => now()->toDateTimeString(),
        ]);
    }

    public function asyncSlow(Request $request): Response
    {
        Sleep::for($this->delay($request))->seconds();

        return Inertia::render('features/navigation/async-requests', [
            'timestamp' => now()->toDateTimeString(),
        ]);
    }

    public function instantVisits(): Response
    {
        return Inertia::render('features/navigation/instant-visits', [
            'sourceTimestamp' => now()->toDateTimeString(),
            'message' => __('showcase.navigation.source_page'),
        ]);
    }

    public function instantVisitTarget(Request $request): Response
    {
        Sleep::for($this->delay($request))->seconds();

        return Inertia::render('features/navigation/instant-visit-target', [
            'greeting' => __('showcase.navigation.server_greeting'),
            'serverTimestamp' => now()->toDateTimeString(),
            'items' => [
                ['id' => 1, 'name' => __('showcase.navigation.server_item', ['letter' => 'A'])],
                ['id' => 2, 'name' => __('showcase.navigation.server_item', ['letter' => 'B'])],
                ['id' => 3, 'name' => __('showcase.navigation.server_item', ['letter' => 'C'])],
            ],
        ]);
    }

    public function manualVisits(): Response
    {
        return Inertia::render('features/navigation/manual-visits', [
            'timestamp' => now()->toDateTimeString(),
            'counter' => random_int(1, 1000),
        ]);
    }

    public function queryVisits(Request $request, #[CurrentUser] User $authenticatedUser): Response
    {
        abort_unless(config()->boolean('demo.query_method'), 404);

        $filters = [
            'search' => $request->string('search')->toString(),
            'organizations' => array_map(intval(...), $request->array('organizations')),
            'favorites' => $request->boolean('favorites'),
        ];

        // Filtre SQL volontairement simple : la page montre le transport QUERY,
        // pas la recherche Typesense des listes du CRM.
        $contacts = Contact::query()
            ->where('account_id', $authenticatedUser->account_id)
            ->when($filters['search'] !== '', fn (Builder $query) => $query->whereAny(
                ['first_name', 'last_name', 'email'],
                'like',
                '%'.$filters['search'].'%',
            ))
            ->when($filters['organizations'] !== [], fn (Builder $query) => $query->whereIn('organization_id', $filters['organizations']))
            ->when($filters['favorites'], fn (Builder $query) => $query->where('is_favorite', true));

        return Inertia::render('features/navigation/query-visits', [
            'filters' => $filters,
            'organizations' => Organization::query()
                ->where('account_id', $authenticatedUser->account_id)
                ->whereHas('contacts')
                ->orderBy('name')
                ->limit(12)
                ->get(['id', 'name'])
                ->map(fn (Organization $organization): array => $organization->only('id', 'name')),
            'contacts' => fn () => (clone $contacts)
                ->with('organization:id,name')
                ->orderBy('last_name')
                ->orderBy('id')
                ->limit(8)
                ->get()
                ->map(fn (Contact $contact): array => [
                    'id' => $contact->id,
                    'name' => $contact->name,
                    'organization' => $contact->organization?->name,
                    'isFavorite' => $contact->is_favorite,
                ]),
            'matches' => Inertia::defer(fn (): int => (clone $contacts)->count()),
            'lastRequest' => fn (): array => [
                'method' => $request->method(),
                'body' => $request->getContent() ?: null,
                'at' => now()->format('H:i:s.v'),
            ],
        ]);
    }

    public function redirectDemo(): Response
    {
        return Inertia::render('features/navigation/redirects', [
            'timestamp' => now()->toDateTimeString(),
        ]);
    }

    public function redirectStandard(): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.navigation.redirected_back'))->back();
    }

    public function redirectToRoute(): RedirectResponse
    {
        Inertia::flash('message', __('showcase.navigation.redirected_to_route'));

        return to_route('features.navigation.redirects');
    }

    public function redirectExternal(): SymfonyResponse
    {
        return Inertia::location(self::EXTERNAL_URL);
    }

    public function scrollManagement(): Response
    {
        return Inertia::render('features/navigation/scroll-management', [
            'timestamp' => now()->toDateTimeString(),
            'items' => collect(range(1, 50))->map(fn (int $i): array => [
                'id' => $i,
                'title' => __('showcase.navigation.item', ['number' => $i]),
                'description' => fake()->sentence(),
            ])->all(),
        ]);
    }

    public function urlFragments(): Response
    {
        return Inertia::render('features/navigation/url-fragments', [
            'timestamp' => now()->toDateTimeString(),
        ]);
    }

    public function redirectWithHash(): RedirectResponse
    {
        return redirect(route('features.navigation.url-fragments', absolute: false).'#server-section');
    }

    public function preserveFragmentRedirect(): RedirectResponse
    {
        return redirect()->action([self::class, 'preserveFragmentTarget'])->preserveFragment();
    }

    public function preserveFragmentTarget(): Response
    {
        return Inertia::render('features/navigation/url-fragments', [
            'timestamp' => now()->toDateTimeString(),
            'redirectedFrom' => __('showcase.navigation.preserve_fragment_redirect'),
        ]);
    }

    /**
     * Délai simulé, plafonné pour qu'une requête ne retienne pas un worker.
     */
    private function delay(Request $request): int
    {
        return max(0, min($request->integer('delay', 2), 5));
    }
}
