<?php

declare(strict_types=1);

namespace App\Http\Controllers\Feature;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

final class LayoutController extends Controller
{
    public function persistentLayouts(): Response
    {
        return Inertia::render('features/layouts/persistent-layouts');
    }

    public function persistentLayoutsPageTwo(): Response
    {
        return Inertia::render('features/layouts/persistent-layouts-page-two');
    }

    public function nestedLayouts(): Response
    {
        return Inertia::render('features/layouts/nested-layouts');
    }

    public function head(): Response
    {
        return Inertia::render('features/layouts/head');
    }

    public function layoutProps(): Response
    {
        return Inertia::render('features/layouts/layout-props');
    }
}
