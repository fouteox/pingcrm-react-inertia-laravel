<?php

declare(strict_types=1);

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\ContactsController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Feature;
use App\Http\Controllers\FetchTranslationsController;
use App\Http\Controllers\OrganizationsController;
use App\Http\Controllers\ReverbExampleController;
use App\Http\Controllers\UsersController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/locales/{locale}/translation.json', FetchTranslationsController::class)->name('i18next.fetch');

// Auth
Route::controller(AuthenticatedSessionController::class)->group(function () {
    Route::middleware('guest')->group(function () {
        Route::get('login', 'create')->name('login');
        Route::post('login', 'store')->name('login.store');
    });
    Route::post('logout', 'destroy')->name('logout');
});

Route::middleware('auth')->group(function () {
    // Dashboard
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    // Users
    Route::resource('users', UsersController::class)->except(['show']);
    Route::put('users/{user}/restore', [UsersController::class, 'restore'])->name('users.restore');

    // Organizations
    Route::resource('organizations', OrganizationsController::class)->except(['show']);
    Route::put('organizations/{organization}/restore', [OrganizationsController::class, 'restore'])->name('organizations.restore');

    // Contacts
    Route::resource('contacts', ContactsController::class)->except(['show']);
    Route::put('contacts/{contact}/restore', [ContactsController::class, 'restore'])->name('contacts.restore');

    // Reverb example
    Route::get('/reverb', [ReverbExampleController::class, 'index'])->name('reverb.index');
    Route::post('/reverb', [ReverbExampleController::class, 'store'])->name('reverb.store');

    // Fadogen
    Route::get('/fadogen', function () {
        return Inertia::render('fadogen');
    })->name('fadogen');

    // Pages d'exemple reprises de la démo officielle Inertia v3 (inertiajs/demo-v3)
    Route::prefix('features')->name('features.')->middleware('throttle:features')->group(function () {
        // Forms
        Route::prefix('forms')->name('forms.')->controller(Feature\FormController::class)->group(function () {
            Route::get('use-form', 'useForm')->name('use-form');
            Route::post('use-form', 'submitUseForm');

            Route::get('form-component', 'formComponent')->name('form-component');
            Route::post('form-component', 'submitFormComponent')->middleware('precognitive');

            Route::get('file-uploads', 'fileUploads')->name('file-uploads');
            Route::post('file-uploads', 'submitFileUploads');

            Route::get('validation', 'validation')->name('validation');
            Route::post('validation', 'submitValidation');
            Route::post('validation/secondary', 'submitValidationSecondary')->name('validation.secondary');

            Route::get('precognition', 'precognition')->name('precognition');
            Route::post('precognition', 'storeAccount')->middleware('precognitive');

            Route::get('optimistic-updates', 'optimisticUpdates')->name('optimistic-updates');
            Route::post('optimistic-toggle/{contact}', 'toggleFavorite')->name('optimistic-toggle');

            Route::get('use-form-context', 'useFormContext')->name('use-form-context');

            Route::get('dotted-keys', 'dottedKeys')->name('dotted-keys');
            Route::post('dotted-keys', 'submitDottedKeys');

            Route::get('wayfinder', 'wayfinder')->name('wayfinder');
        });

        // Navigation
        Route::prefix('navigation')->name('navigation.')->controller(Feature\NavigationController::class)->group(function () {
            Route::match(['get', 'query'], 'links', 'links')->name('links');
            Route::match(['post', 'put', 'patch', 'delete'], 'links', 'linksAction');

            Route::get('preserve-state', 'preserveState')->name('preserve-state');
            Route::get('preserve-scroll', 'preserveScroll')->name('preserve-scroll');
            Route::get('view-transitions', 'viewTransitions')->name('view-transitions');

            Route::get('history-management', 'historyManagement')->name('history-management');
            Route::post('history-management', 'historyAction');

            Route::get('async-requests', 'asyncRequests')->name('async-requests');
            Route::get('async-slow', 'asyncSlow')->name('async-slow');

            Route::get('manual-visits', 'manualVisits')->name('manual-visits');

            Route::get('redirects', 'redirectDemo')->name('redirects');
            Route::post('redirects/back', 'redirectStandard')->name('redirects.back');
            Route::post('redirects/to-route', 'redirectToRoute')->name('redirects.to-route');
            Route::post('redirects/external', 'redirectExternal')->name('redirects.external');

            Route::get('scroll-management', 'scrollManagement')->name('scroll-management');

            Route::get('instant-visits', 'instantVisits')->name('instant-visits');
            Route::get('instant-visit-target', 'instantVisitTarget')->name('instant-visit-target');

            Route::match(['get', 'query'], 'query-visits', 'queryVisits')->name('query-visits');

            Route::get('url-fragments', 'urlFragments')->name('url-fragments');
            Route::match(['get', 'post'], 'url-fragments/redirect-hash', 'redirectWithHash')->name('url-fragments.redirect-hash');
            Route::get('url-fragments/preserve-target', 'preserveFragmentTarget')->name('url-fragments.preserve-target');
            Route::get('url-fragments/preserve-redirect', 'preserveFragmentRedirect')->name('url-fragments.preserve-redirect');
        });

        // Data Loading
        Route::prefix('data-loading')->name('data-loading.')->group(function () {
            Route::controller(Feature\DataLoadingController::class)->group(function () {
                Route::get('deferred-props', 'deferredProps')->name('deferred-props');
                Route::get('partial-reloads', 'partialReloads')->name('partial-reloads');
                Route::get('infinite-scroll', 'infiniteScroll')->name('infinite-scroll');
                Route::get('when-visible', 'whenVisible')->name('when-visible');
                Route::get('polling', 'polling')->name('polling');
                Route::get('prop-merging', 'propMerging')->name('prop-merging');
                Route::get('once-props/{page?}', 'onceProps')->name('once-props')->where('page', '[12]');
                Route::get('optional-props', 'optionalProps')->name('optional-props');
                Route::get('big-integers', 'bigIntegers')->name('big-integers');
                Route::post('big-integers', 'submitBigInteger');
            });

            Route::controller(Feature\LivePropsController::class)->group(function () {
                Route::get('live-props', 'show')->name('live-props');
                Route::post('live-props/votes', 'castVote')->name('live-props.votes')->middleware('throttle:broadcasts');
                Route::post('live-props/reactions', 'addReaction')->name('live-props.reactions')->middleware('throttle:broadcasts');
                Route::post('live-props/ticks', 'burstTicks')->name('live-props.ticks')->middleware('throttle:broadcasts');
            });
        });

        // Prefetching
        Route::prefix('prefetching')->name('prefetching.')->controller(Feature\PrefetchingController::class)->group(function () {
            Route::get('link-prefetch', 'linkPrefetch')->name('link-prefetch');
            Route::get('stale-while-revalidate', 'staleWhileRevalidate')->name('stale-while-revalidate');
            Route::get('manual-prefetch', 'manualPrefetch')->name('manual-prefetch');
            Route::get('cache-management', 'cacheManagement')->name('cache-management');
        });

        // State Management
        Route::prefix('state')->name('state.')->controller(Feature\StateController::class)->group(function () {
            Route::get('remember', 'remember')->name('remember');
            Route::get('flash-data', 'flashData')->name('flash-data');
            Route::post('flash-data', 'storeFlashData');
            Route::post('flash-data/error', 'storeFlashDataError')->name('flash-data.error');
            Route::post('flash-data/warning', 'storeFlashDataWarning')->name('flash-data.warning');
            Route::get('shared-props', 'sharedProps')->name('shared-props');
        });

        // Layouts & Head
        Route::prefix('layouts')->name('layouts.')->controller(Feature\LayoutController::class)->group(function () {
            Route::get('persistent-layouts', 'persistentLayouts')->name('persistent-layouts');
            Route::get('persistent-layouts/page-2', 'persistentLayoutsPageTwo')->name('persistent-layouts.page-2');
            Route::get('nested-layouts', 'nestedLayouts')->name('nested-layouts');
            Route::get('head', 'head')->name('head');
            Route::get('layout-props', 'layoutProps')->name('layout-props');
        });

        // Events & Lifecycle
        Route::prefix('events')->name('events.')->controller(Feature\EventController::class)->group(function () {
            Route::get('global-events', 'globalEvents')->name('global-events');
            Route::post('global-events/action', 'globalEventsAction')->name('global-events.action');

            Route::get('once-events', 'onceEvents')->name('once-events');
            Route::post('once-events/action', 'onceEventsAction')->name('once-events.action');

            Route::get('visit-callbacks', 'visitCallbacks')->name('visit-callbacks');
            Route::post('visit-callbacks/action', 'visitCallbacksAction')->name('visit-callbacks.action');

            Route::get('progress', 'progress')->name('progress');
            Route::get('progress/slow', 'progressSlow')->name('progress.slow');

            Route::get('location-event', 'locationEvent')->name('location-event');
            Route::get('location-event/deploy', 'deployNewVersion')->name('location-event.deploy');
        });

        // Error Handling
        Route::prefix('errors')->name('errors.')->controller(Feature\NetworkErrorController::class)->group(function () {
            Route::get('http-exceptions', 'httpExceptions')->name('http-exceptions');
            Route::get('http-exceptions/403', 'httpException403')->name('http-exceptions.403');
            Route::get('http-exceptions/404', 'httpException404')->name('http-exceptions.404');
            Route::get('http-exceptions/500', 'httpException500')->name('http-exceptions.500');
            Route::get('http-exceptions/unhandled', 'httpExceptionUnhandled')->name('http-exceptions.unhandled');

            Route::get('network-errors', 'networkErrors')->name('network-errors');
        });

        // HTTP
        Route::prefix('http')->name('http.')->controller(Feature\HttpController::class)->group(function () {
            Route::get('use-http', 'useHttp')->name('use-http');
            Route::post('use-http/api', 'useHttpApi')->name('use-http.api');
        });
    });
});
