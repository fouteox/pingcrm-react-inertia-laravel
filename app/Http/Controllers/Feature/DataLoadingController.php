<?php

declare(strict_types=1);

namespace App\Http\Controllers\Feature;

use App\Exceptions\FlakyReportException;
use App\Http\Controllers\Controller;
use App\Http\Resources\Feature\ShowcaseContactResource;
use App\Models\Contact;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Sleep;
use Inertia\Inertia;
use Inertia\Response;

final class DataLoadingController extends Controller
{
    public function deferredProps(Request $request, #[CurrentUser] User $authenticatedUser): Response
    {
        return Inertia::render('features/data-loading/deferred-props', [
            'quickStat' => __('showcase.data_loading.loaded_instantly'),
            'slowStats' => Inertia::defer(function () use ($authenticatedUser): array {
                Sleep::for(800)->milliseconds();

                return [
                    'totalContacts' => $this->contacts($authenticatedUser)->count(),
                    'totalFavorites' => $this->contacts($authenticatedUser)->where('is_favorite', true)->count(),
                ];
            }),
            'heavyData' => Inertia::defer(function () use ($authenticatedUser): array {
                Sleep::for(1500)->milliseconds();

                return $this->contactNames($this->contacts($authenticatedUser)->latest()->orderByDesc('id')->limit(5));
            }, 'heavy'),
            'flakyReport' => Inertia::defer(function () use ($request): array {
                Sleep::for(600)->milliseconds();

                if (! $request->hasHeader('X-Force-Success')) {
                    throw new FlakyReportException('Upstream report service is unavailable.');
                }

                return ['value' => random_int(1000, 9999)];
            }, rescue: true),
        ]);
    }

    public function partialReloads(#[CurrentUser] User $authenticatedUser): Response
    {
        return Inertia::render('features/data-loading/partial-reloads', [
            'users' => fn (): array => [
                ['id' => 1, 'name' => 'Alice', 'role' => 'Admin'],
                ['id' => 2, 'name' => 'Bob', 'role' => 'Editor'],
                ['id' => 3, 'name' => 'Charlie', 'role' => 'Viewer'],
            ],
            'stats' => fn (): array => [
                'total' => $this->contacts($authenticatedUser)->count(),
                'favorites' => $this->contacts($authenticatedUser)->where('is_favorite', true)->count(),
            ],
            'timestamp' => fn (): string => now()->toDateTimeString(),
            'randomNumber' => fn (): int => random_int(1, 1000),
        ]);
    }

    public function infiniteScroll(Request $request, #[CurrentUser] User $authenticatedUser): Response
    {
        $query = $this->contacts($authenticatedUser)
            ->with('organization')
            ->when($request->boolean('favorites'), fn (Builder $query) => $query->where('is_favorite', true))
            ->latest()
            ->orderByDesc('id');

        return Inertia::render('features/data-loading/infinite-scroll', [
            'contacts' => Inertia::scroll(
                ShowcaseContactResource::collection($query->cursorPaginate(10))
            ),
        ]);
    }

    public function whenVisible(#[CurrentUser] User $authenticatedUser): Response
    {
        return Inertia::render('features/data-loading/when-visible', [
            'section1' => Inertia::optional(function () use ($authenticatedUser): array {
                Sleep::for(500)->milliseconds();

                return $this->contactNames($this->contacts($authenticatedUser)->orderBy('id')->limit(3));
            }),
            'section2' => Inertia::optional(function () use ($authenticatedUser): array {
                Sleep::for(800)->milliseconds();

                return [
                    'totalContacts' => $this->contacts($authenticatedUser)->count(),
                    'generated' => now()->toDateTimeString(),
                ];
            }),
            'section3' => Inertia::optional(function () use ($authenticatedUser): array {
                Sleep::for(600)->milliseconds();

                return $this->contactNames(
                    $this->contacts($authenticatedUser)->where('is_favorite', true)->orderBy('id')->limit(5)
                );
            }),
        ]);
    }

    public function polling(#[CurrentUser] User $authenticatedUser): Response
    {
        return Inertia::render('features/data-loading/polling', [
            'currentTime' => now()->toDateTimeString(),
            // Partial reloads that only ask for the current time skip the delay
            'randomNumber' => function (): int {
                Sleep::for(random_int(500, 3000))->milliseconds();

                return random_int(1, 1000);
            },
            'contactCount' => $this->contacts($authenticatedUser)->count(),
        ]);
    }

    public function propMerging(Request $request): Response
    {
        $pool = [
            ['id' => 1, 'name' => 'Alice'],
            ['id' => 2, 'name' => 'Bob'],
            ['id' => 3, 'name' => 'Charlie'],
            ['id' => 4, 'name' => 'Diana'],
            ['id' => 5, 'name' => 'Eve'],
        ];

        $resetProps = explode(',', (string) $request->header('X-Inertia-Reset', ''));
        $isPartialReload = $request->header('X-Inertia-Partial-Data') !== null;

        $count = ! in_array('contacts', $resetProps, true) && $isPartialReload
            ? min((int) $request->session()->get('prop_merging_count', 1) + 1, 5)
            : 1;

        $request->session()->put('prop_merging_count', $count);

        return Inertia::render('features/data-loading/prop-merging', [
            'notifications' => Inertia::merge([
                [
                    'id' => random_int(1000, 9999),
                    'message' => __('showcase.data_loading.notification_at', ['time' => now()->toTimeString()]),
                    'type' => Arr::random(['info', 'success', 'warning', 'error', 'alert', 'update', 'reminder', 'system', 'promo', 'social']),
                ],
            ]),
            'activities' => Inertia::merge([
                [
                    'id' => random_int(1000, 9999),
                    'action' => Arr::random(['created', 'updated', 'deleted', 'restored', 'archived', 'published']),
                    'subject' => Arr::random(['Contact', 'Organization', 'Note', 'Invoice', 'Report', 'Task']),
                    'time' => now()->toTimeString(),
                ],
            ])->prepend(),
            'contacts' => Inertia::merge(
                collect($pool)->take($count)->map(fn (array $contact): array => [
                    ...$contact,
                    'updated' => now()->toTimeString(),
                ])->all(),
            )->matchOn('id'),
            'timestamp' => now()->toDateTimeString(),
        ]);
    }

    public function optionalProps(#[CurrentUser] User $authenticatedUser): Response
    {
        return Inertia::render('features/data-loading/optional-props', [
            'regularData' => [
                'timestamp' => now()->toDateTimeString(),
                'message' => __('showcase.data_loading.always_included'),
            ],
            'optionalData' => Inertia::optional(function () use ($authenticatedUser): array {
                Sleep::for(500)->milliseconds();

                return [
                    'generatedAt' => now()->toDateTimeString(),
                    'contacts' => $this->contactNames($this->contacts($authenticatedUser)->orderBy('id')->limit(3)),
                ];
            }),
            'deferredData' => Inertia::defer(function () use ($authenticatedUser): array {
                Sleep::for(600)->milliseconds();

                return [
                    'generatedAt' => now()->toDateTimeString(),
                    'totalContacts' => $this->contacts($authenticatedUser)->count(),
                ];
            }),
        ]);
    }

    public function onceProps(int $page = 1): Response
    {
        return Inertia::render('features/data-loading/once-props', [
            'page' => $page,
            'staticData' => Inertia::once(fn (): array => [
                'generatedAt' => now()->toDateTimeString(),
                'randomId' => random_int(1000, 9999),
            ]),
            'freshData' => Inertia::once(fn (): array => [
                'generatedAt' => now()->toDateTimeString(),
                'value' => random_int(1, 1000),
            ])->fresh(),
            'expiringData' => Inertia::once(fn (): array => [
                'generatedAt' => now()->toDateTimeString(),
                'value' => random_int(1, 1000),
            ])->until(now()->addSeconds(5)),
            'aliasedData' => Inertia::once(fn (): array => [
                'generatedAt' => now()->toDateTimeString(),
                'value' => random_int(1, 1000),
            ])->as('shared-once-key'),
            'dynamicData' => [
                'timestamp' => now()->toDateTimeString(),
                'randomNumber' => random_int(1, 1000),
            ],
        ]);
    }

    public function bigIntegers(Request $request): Response
    {
        $preserve = $request->boolean('preserve', true);

        return Inertia::render('features/data-loading/big-integers', [
            'preserve' => $preserve,
            'orderId' => 900719925474099988,
            'expectedOrderId' => '900719925474099988',
            'customerId' => 42,
        ])->preserveBigIntegers($preserve);
    }

    public function submitBigInteger(Request $request): RedirectResponse
    {
        $request->validate(['id' => ['required', 'integer']]);

        return Inertia::flash('receivedOrderId', (string) $request->integer('id'))->back();
    }

    /**
     * Les pages d'exemple ne lisent que les contacts du compte connecté,
     * comme le reste du CRM.
     *
     * @return Builder<Contact>
     */
    private function contacts(User $user): Builder
    {
        return Contact::query()->where('account_id', $user->account_id);
    }

    /**
     * @param  Builder<Contact>  $query
     * @return list<array{id: int, name: string}>
     */
    private function contactNames(Builder $query): array
    {
        return array_values(
            $query->get()->map(fn (Contact $contact): array => ['id' => $contact->id, 'name' => $contact->name])->all()
        );
    }
}
