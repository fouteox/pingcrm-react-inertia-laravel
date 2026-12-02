<?php

declare(strict_types=1);

namespace App\Http\Controllers\Feature;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

final class NetworkErrorController extends Controller
{
    public function httpExceptions(): Response
    {
        return Inertia::render('features/errors/http-exceptions');
    }

    public function httpException403(): never
    {
        abort(403, 'Forbidden');
    }

    public function httpException404(): never
    {
        abort(404, 'Not Found');
    }

    public function httpException500(): never
    {
        abort(500, 'Server Error');
    }

    public function httpExceptionUnhandled(): never
    {
        abort(418, "I'm a teapot");
    }

    public function networkErrors(): Response
    {
        return Inertia::render('features/errors/network-errors');
    }
}
