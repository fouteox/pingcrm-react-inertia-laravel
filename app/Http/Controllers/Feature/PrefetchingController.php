<?php

declare(strict_types=1);

namespace App\Http\Controllers\Feature;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

final class PrefetchingController extends Controller
{
    public function linkPrefetch(): Response
    {
        return Inertia::render('features/prefetching/link-prefetch');
    }

    public function staleWhileRevalidate(): Response
    {
        return Inertia::render('features/prefetching/stale-while-revalidate');
    }

    public function manualPrefetch(): Response
    {
        return Inertia::render('features/prefetching/manual-prefetch');
    }

    public function cacheManagement(): Response
    {
        return Inertia::render('features/prefetching/cache-management');
    }
}
