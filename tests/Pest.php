<?php

declare(strict_types=1);

use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\BrowserTestCase;
use Tests\TestCase;

uses(TestCase::class, RefreshDatabase::class)->in('Feature');
uses(TestCase::class)->in('Integration');
uses(BrowserTestCase::class, RefreshDatabase::class)->in('Browser');

/**
 * En-têtes d'une visite Inertia portant la version courante des assets : sans
 * elle, un build présent dans public/build ferait répondre 409 au middleware.
 *
 * @param  array<string, string>  $headers
 * @return array<string, string>
 */
function inertiaHeaders(array $headers = []): array
{
    return [
        'X-Inertia' => 'true',
        'X-Inertia-Version' => (string) app(HandleInertiaRequests::class)->version(request()),
        ...$headers,
    ];
}
