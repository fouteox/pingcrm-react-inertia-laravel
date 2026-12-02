<?php

declare(strict_types=1);

namespace App\Http\Controllers\Feature;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

final class StateController extends Controller
{
    public function remember(): Response
    {
        return Inertia::render('features/state/remember');
    }

    public function flashData(): Response
    {
        return Inertia::render('features/state/flash-data');
    }

    public function storeFlashData(): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.state.flash_success'))
            ->flash('type', 'success')
            ->back();
    }

    public function storeFlashDataError(): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.state.flash_error'))
            ->flash('type', 'error')
            ->back();
    }

    public function storeFlashDataWarning(): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.state.flash_warning'))
            ->flash('type', 'warning')
            ->back();
    }

    public function sharedProps(): Response
    {
        return Inertia::render('features/state/shared-props');
    }
}
