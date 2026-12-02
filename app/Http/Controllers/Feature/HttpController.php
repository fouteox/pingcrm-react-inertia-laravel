<?php

declare(strict_types=1);

namespace App\Http\Controllers\Feature;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

final class HttpController extends Controller
{
    public function useHttp(): Response
    {
        return Inertia::render('features/http/use-http');
    }

    public function useHttpApi(Request $request): JsonResponse
    {
        return response()->json([
            'message' => __('showcase.http.hello', ['name' => $request->string('name', __('showcase.http.world'))->toString()]),
            'timestamp' => now()->toISOString(),
        ]);
    }
}
