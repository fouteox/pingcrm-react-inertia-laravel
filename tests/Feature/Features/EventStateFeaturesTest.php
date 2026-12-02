<?php

declare(strict_types=1);

use App\Models\User;
use Illuminate\Support\Sleep;

beforeEach(function () {
    Sleep::fake();
    $this->actingAs(User::factory()->create());
});

it('flashes a message after each event demo action', function (string $path, string $from, string $message) {
    $this->from($from)
        ->post($path)
        ->assertRedirect($from)
        ->assertInertiaFlash('message', $message);
})->with([
    ['/features/events/global-events/action', '/features/events/global-events', 'Action completed successfully!'],
    ['/features/events/once-events/action', '/features/events/once-events', 'One-shot action fired!'],
    ['/features/events/visit-callbacks/action', '/features/events/visit-callbacks', 'Visit callback action completed!'],
]);

it('responds with a 409 location visit carrying the new version on a version mismatch', function () {
    $this->withHeaders(['X-Inertia' => 'true', 'X-Inertia-Version' => 'stale-version'])
        ->get('/features/events/location-event/deploy')
        ->assertStatus(409)
        ->assertHeader('X-Inertia-Location', url('/features/events/location-event/deploy'))
        ->assertHeader('X-Inertia-Version', 'new-asset-version-hash');
});

it('restores the real asset version on the request after a simulated deploy', function () {
    $this->get('/features/events/location-event/deploy')->assertRedirect();

    $version = $this->get('/features/events/location-event')->inertiaPage()['version'];

    expect($version)->not->toBe('new-asset-version-hash');
});

it('holds the slow progress page for two seconds', function () {
    $this->get('/features/events/progress/slow')->assertSuccessful();

    Sleep::assertSequence([Sleep::for(2)->seconds()]);
});

it('flashes each type of the flash data demo', function (string $path, string $message, string $type) {
    $this->from('/features/state/flash-data')
        ->post($path)
        ->assertRedirect('/features/state/flash-data')
        ->assertInertiaFlash('message', $message)
        ->assertInertiaFlash('type', $type);
})->with([
    ['/features/state/flash-data', 'This is a flash message from the server!', 'success'],
    ['/features/state/flash-data/error', 'Something went wrong!', 'error'],
    ['/features/state/flash-data/warning', 'Please check your input.', 'warning'],
]);

it('answers the useHttp demo with plain JSON', function () {
    $this->postJson('/features/http/use-http/api', ['name' => 'Ada'])
        ->assertOk()
        ->assertJsonPath('message', 'Hello, Ada!')
        ->assertJsonStructure(['message', 'timestamp']);

    $this->postJson('/features/http/use-http/api')->assertJsonPath('message', 'Hello, World!');
});

it('aborts with the status each HTTP exception demo announces', function (string $path, int $status) {
    $this->get($path)->assertStatus($status);
})->with([
    ['/features/errors/http-exceptions/403', 403],
    ['/features/errors/http-exceptions/404', 404],
    ['/features/errors/http-exceptions/500', 500],
    ['/features/errors/http-exceptions/unhandled', 418],
]);

it('answers a French visitor in French', function () {
    $this->withHeaders(['Accept-Language' => 'fr'])
        ->from('/features/state/flash-data')
        ->post('/features/state/flash-data')
        ->assertInertiaFlash('message', 'Ceci est un message flash du serveur !');

    $this->withHeaders(['Accept-Language' => 'fr'])
        ->post('/features/forms/validation', [])
        ->assertSessionHasErrors(['name' => 'Indiquez votre nom complet.']);

    $this->withHeaders(['Accept-Language' => 'fr'])
        ->postJson('/features/http/use-http/api', ['name' => 'Ada'])
        ->assertJsonPath('message', 'Bonjour, Ada !');
});

it('translates every server message of the feature pages into French', function () {
    $english = Illuminate\Support\Arr::dot(require lang_path('en/showcase.php'));
    $french = Illuminate\Support\Arr::dot(require lang_path('fr/showcase.php'));

    expect(array_keys($french))->toBe(array_keys($english));

    foreach ($english as $key => $message) {
        preg_match_all('/:[a-z_]+/', $message, $placeholders);
        preg_match_all('/:[a-z_]+/', $french[$key], $translatedPlaceholders);

        expect(collect($translatedPlaceholders[0])->sort()->values()->all())
            ->toBe(collect($placeholders[0])->sort()->values()->all(), "Placeholders differ for [{$key}].");
    }
});
