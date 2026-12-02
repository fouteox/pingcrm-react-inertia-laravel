<?php

declare(strict_types=1);

use App\Models\Contact;
use App\Models\User;
use Illuminate\Support\Sleep;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    Sleep::fake();
});

dataset('feature pages', [
    // Forms
    ['/features/forms/use-form', 'features/forms/use-form'],
    ['/features/forms/form-component', 'features/forms/form-component'],
    ['/features/forms/file-uploads', 'features/forms/file-uploads'],
    ['/features/forms/validation', 'features/forms/validation'],
    ['/features/forms/precognition', 'features/forms/precognition'],
    ['/features/forms/optimistic-updates', 'features/forms/optimistic-updates'],
    ['/features/forms/use-form-context', 'features/forms/use-form-context'],
    ['/features/forms/dotted-keys', 'features/forms/dotted-keys'],
    ['/features/forms/wayfinder', 'features/forms/wayfinder'],
    // Navigation
    ['/features/navigation/links', 'features/navigation/links'],
    ['/features/navigation/preserve-state', 'features/navigation/preserve-state'],
    ['/features/navigation/preserve-scroll', 'features/navigation/preserve-scroll'],
    ['/features/navigation/view-transitions', 'features/navigation/view-transitions'],
    ['/features/navigation/history-management', 'features/navigation/history-management'],
    ['/features/navigation/async-requests', 'features/navigation/async-requests'],
    ['/features/navigation/async-slow', 'features/navigation/async-requests'],
    ['/features/navigation/manual-visits', 'features/navigation/manual-visits'],
    ['/features/navigation/redirects', 'features/navigation/redirects'],
    ['/features/navigation/scroll-management', 'features/navigation/scroll-management'],
    ['/features/navigation/instant-visits', 'features/navigation/instant-visits'],
    ['/features/navigation/instant-visit-target', 'features/navigation/instant-visit-target'],
    ['/features/navigation/query-visits', 'features/navigation/query-visits'],
    ['/features/navigation/url-fragments', 'features/navigation/url-fragments'],
    ['/features/navigation/url-fragments/preserve-target', 'features/navigation/url-fragments'],
    // Data loading
    ['/features/data-loading/deferred-props', 'features/data-loading/deferred-props'],
    ['/features/data-loading/partial-reloads', 'features/data-loading/partial-reloads'],
    ['/features/data-loading/infinite-scroll', 'features/data-loading/infinite-scroll'],
    ['/features/data-loading/when-visible', 'features/data-loading/when-visible'],
    ['/features/data-loading/polling', 'features/data-loading/polling'],
    ['/features/data-loading/prop-merging', 'features/data-loading/prop-merging'],
    ['/features/data-loading/once-props', 'features/data-loading/once-props'],
    ['/features/data-loading/once-props/2', 'features/data-loading/once-props'],
    ['/features/data-loading/optional-props', 'features/data-loading/optional-props'],
    ['/features/data-loading/big-integers', 'features/data-loading/big-integers'],
    ['/features/data-loading/live-props', 'features/data-loading/live-props'],
    // Prefetching
    ['/features/prefetching/link-prefetch', 'features/prefetching/link-prefetch'],
    ['/features/prefetching/stale-while-revalidate', 'features/prefetching/stale-while-revalidate'],
    ['/features/prefetching/manual-prefetch', 'features/prefetching/manual-prefetch'],
    ['/features/prefetching/cache-management', 'features/prefetching/cache-management'],
    // State
    ['/features/state/remember', 'features/state/remember'],
    ['/features/state/flash-data', 'features/state/flash-data'],
    ['/features/state/shared-props', 'features/state/shared-props'],
    // Layouts
    ['/features/layouts/persistent-layouts', 'features/layouts/persistent-layouts'],
    ['/features/layouts/persistent-layouts/page-2', 'features/layouts/persistent-layouts-page-two'],
    ['/features/layouts/nested-layouts', 'features/layouts/nested-layouts'],
    ['/features/layouts/head', 'features/layouts/head'],
    ['/features/layouts/layout-props', 'features/layouts/layout-props'],
    // Events
    ['/features/events/global-events', 'features/events/global-events'],
    ['/features/events/once-events', 'features/events/once-events'],
    ['/features/events/visit-callbacks', 'features/events/visit-callbacks'],
    ['/features/events/progress', 'features/events/progress'],
    ['/features/events/progress/slow', 'features/events/progress'],
    ['/features/events/location-event', 'features/events/location-event'],
    // Errors
    ['/features/errors/http-exceptions', 'features/errors/http-exceptions'],
    ['/features/errors/network-errors', 'features/errors/network-errors'],
    // HTTP
    ['/features/http/use-http', 'features/http/use-http'],
]);

it('renders every feature page with its React component', function (string $path, string $component) {
    $user = User::factory()->create();
    Contact::factory()->for($user->account)->create();

    $this->actingAs($user)
        ->get($path)
        ->assertSuccessful()
        ->assertInertia(fn (Assert $assert) => $assert->component($component));
})->with('feature pages');

it('redirects guests away from the feature pages', function (string $path) {
    $this->get($path)->assertRedirect(route('login', absolute: false));
})->with('feature pages');

it('shares whether the QUERY demos are enabled', function (bool $enabled) {
    config()->set('demo.query_method', $enabled);

    $this->actingAs(User::factory()->create())
        ->get('/features/forms/use-form')
        ->assertInertia(fn (Assert $assert) => $assert->where('queryMethod', $enabled));
})->with([true, false]);
