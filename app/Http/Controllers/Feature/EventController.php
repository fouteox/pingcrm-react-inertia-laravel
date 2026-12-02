<?php

declare(strict_types=1);

namespace App\Http\Controllers\Feature;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Sleep;
use Inertia\Inertia;
use Inertia\Response;

final class EventController extends Controller
{
    public function globalEvents(): Response
    {
        return Inertia::render('features/events/global-events');
    }

    public function globalEventsAction(): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.events.action_completed'))->back();
    }

    public function onceEvents(): Response
    {
        return Inertia::render('features/events/once-events');
    }

    public function onceEventsAction(): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.events.one_shot_fired'))->back();
    }

    public function visitCallbacks(): Response
    {
        return Inertia::render('features/events/visit-callbacks');
    }

    public function visitCallbacksAction(): RedirectResponse
    {
        return Inertia::flash('message', __('showcase.events.visit_callback_completed'))->back();
    }

    public function progress(): Response
    {
        return Inertia::render('features/events/progress');
    }

    public function progressSlow(): Response
    {
        Sleep::for(2)->seconds();

        return Inertia::render('features/events/progress');
    }

    public function locationEvent(): Response
    {
        return Inertia::render('features/events/location-event');
    }

    /**
     * Simule un déploiement pour la seule requête en cours : le middleware
     * Inertia rétablit la vraie version des assets à chaque requête, Octane
     * compris.
     */
    public function deployNewVersion(): RedirectResponse
    {
        Inertia::version('new-asset-version-hash');

        return back();
    }
}
