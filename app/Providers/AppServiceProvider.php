<?php

declare(strict_types=1);

namespace App\Providers;

use App\Support\Reverb\EventLoopWatchdog;
use App\Support\Reverb\ReverbLogger;
use GuzzleHttp\Client as HttpClient;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Console\Events\CommandStarting;
use Illuminate\Contracts\Container\Container;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use Inertia\Inertia;
use Inertia\Support\Header;
use InvalidArgumentException;
use Laravel\Reverb\Contracts\Logger as ReverbLoggerContract;
use Laravel\Scout\EngineManager;
use Laravel\Scout\Engines\TypesenseEngine;
use React\EventLoop\Loop;
use Symfony\Component\HttpFoundation\Response;
use Typesense\Client;

final class AppServiceProvider extends ServiceProvider
{
    /**
     * The path to the "home" route for your application.
     *
     * This is used by Laravel authentication to redirect users after login.
     *
     * @var string
     */
    public const string HOME = '/';

    /**
     * Register any application services.
     */
    public function register(): void
    {
        JsonResource::withoutWrapping();

        $this->app->bind(Client::class, fn () => new Client([
            ...Config::array('scout.typesense.client-settings'),
            'client' => new HttpClient([
                'connect_timeout' => $this->typesenseSeconds('connection_timeout_seconds'),
                'timeout' => $this->typesenseSeconds('request_timeout_seconds'),
            ]),
        ]));

        // Remplace le NullLogger de Reverb ; `reverb:start --debug` garde sa
        // sortie console.
        $this->app->instance(ReverbLoggerContract::class, new ReverbLogger);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->app->make(EngineManager::class)->extend('typesense', fn (Container $app) => new TypesenseEngine(
            $app->make(Client::class),
            (int) Config::get('scout.typesense.max_total_results', 1000),
        ));

        // Hors production, un chargement paresseux (N+1) ou un attribut non
        // « fillable » silencieusement ignoré lèvent une exception au lieu de
        // n'apparaître qu'en production. L'accès aux attributs manquants reste
        // toléré : un modèle tout juste créé ne porte pas ses colonnes à
        // valeur par défaut (deleted_at) tant qu'il n'est pas relu.
        Model::preventLazyLoading(! $this->app->isProduction());
        Model::preventSilentlyDiscardingAttributes(! $this->app->isProduction());

        Vite::prefetch(concurrency: 3);

        $this->configureFeatureRateLimiting();

        Event::listen(CommandStarting::class, function (CommandStarting $event): void {
            if ($event->command === 'reverb:start') {
                $this->guardReverbEventLoop();
            }
        });
    }

    private function guardReverbEventLoop(): void
    {
        $interval = Config::integer('reverb.servers.reverb.watchdog.interval');

        if ($interval <= 0) {
            return;
        }

        EventLoopWatchdog::forCurrentProcess(
            Loop::get(...),
            Config::float('reverb.servers.reverb.watchdog.cpu_threshold'),
            Config::integer('reverb.servers.reverb.watchdog.periods'),
        )->install($interval);
    }

    /**
     * Un délai Typesense, en secondes. Lu d'une variable d'environnement, il
     * arrive en chaîne, que Guzzle 8 refuse avant d'envoyer la requête.
     */
    private function typesenseSeconds(string $setting): float
    {
        $seconds = Config::get("scout.typesense.client-settings.$setting");

        if (! is_numeric($seconds)) {
            throw new InvalidArgumentException("Le délai Typesense « $setting » doit être un nombre de secondes.");
        }

        return (float) $seconds;
    }

    /**
     * Les pages d'exemple exposent des routes volontairement lentes à une
     * démo publique : elles sont limitées par adresse IP. Les rechargements
     * partiels ont leur propre plafond, plus haut, pour que les démonstrations
     * de polling ne l'atteignent pas.
     */
    private function configureFeatureRateLimiting(): void
    {
        RateLimiter::for('features', fn (Request $request): Limit => ($request->hasHeader(Header::PARTIAL_COMPONENT)
            ? Limit::perMinute(600)->by('features-partial|'.$request->ip())
            : Limit::perMinute(120)->by('features|'.$request->ip())
        )->response($this->throttledFeatureResponse(...)));

        // La page des props en direct diffuse à tous les visiteurs : chacun
        // est empêché de saturer le canal.
        RateLimiter::for('broadcasts', fn (Request $request): Limit => Limit::perMinute(30)
            ->by('broadcasts|'.$request->ip())
            ->response($this->throttledFeatureResponse(...)));
    }

    /**
     * Le traitement habituel d'un 429 renvoie à la page précédente. Ici elle
     * est elle-même limitée : la visite bouclerait de redirection en
     * redirection. Les visites Inertia retournent donc au tableau de bord,
     * les appels JSON reçoivent le 429 tel quel.
     *
     * @param  array<string, string>  $headers
     */
    private function throttledFeatureResponse(Request $request, array $headers): Response
    {
        if ($request->expectsJson() && ! $request->inertia()) {
            return response()->json(['message' => __('Sorry, you are making too many requests to our servers.')], 429, $headers);
        }

        Inertia::flash('error', __('Sorry, you are making too many requests to our servers.'));

        return to_route('dashboard', status: 303)->withHeaders($headers);
    }
}
