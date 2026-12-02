import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { CodeBlock } from '@/components/code-block';
import { EventLogCard, useEventLog } from '@/components/event-log';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import {
    httpException403,
    httpException404,
    httpException500,
    httpExceptionUnhandled,
} from '@/wayfinder/App/Http/Controllers/Feature/NetworkErrorController';
import fr from './http-exceptions.fr';

export default function HttpExceptions() {
    const { t } = usePageTranslation(fr);
    const { entries, log, clear } = useEventLog();
    const [interceptEnabled, setInterceptEnabled] = useState(false);

    useEffect(() => {
        if (!interceptEnabled) {
            return;
        }

        return router.on('httpException', (event) => {
            event.preventDefault();
            log(t('Intercepted HTTP {{status}}. Default error modal suppressed.', { status: event.detail.response.status }));
        });
    }, [interceptEnabled, log, t]);

    function toggleIntercept() {
        log(interceptEnabled ? t('Global httpException listener removed') : t('Global httpException listener registered'));
        setInterceptEnabled(!interceptEnabled);
    }

    function triggerUnhandledError() {
        router.get(
            httpExceptionUnhandled.url(),
            {},
            {
                preserveScroll: true,
                preserveState: true,
                onHttpException: (response) => {
                    log(t('onHttpException callback fired: HTTP {{status}}', { status: response.status }));

                    return interceptEnabled ? false : undefined;
                },
            },
        );
    }

    return (
        <>
            <Head title={t('HTTP Exceptions')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="HTTP Exceptions"
                    docs="advanced/error-handling"
                    controller="app/Http/Controllers/Feature/NetworkErrorController.php"
                >
                    <Rich
                        text={
                            'Errors handled by the <code>$exceptions-&gt;respond()</code> callback of <code>bootstrap/app.php</code> render as full Inertia pages. Unhandled errors can be intercepted client-side with <code>onHttpException</code>.'
                        }
                    />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('Server-Handled Errors')}
                        description={
                            <Rich text="These status codes are handled by the <code>respond()</code> callback and render the <code>error</code> page component. Use your browser's back button to return. In the local and testing environments the callback skips them, so Laravel returns its own error page and Inertia shows it in a modal." />
                        }
                    >
                        <div className="flex flex-wrap gap-2">
                            <Button variant="outline" size="sm" nativeButton={false} render={<Link href={httpException403()} />}>
                                403 Forbidden
                            </Button>
                            <Button variant="outline" size="sm" nativeButton={false} render={<Link href={httpException404()} />}>
                                404 Not Found
                            </Button>
                            <Button variant="destructive" size="sm" nativeButton={false} render={<Link href={httpException500()} />}>
                                500 Server Error
                            </Button>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Client-Side Interception')}
                        description={t(
                            'Errors NOT handled server-side trigger the httpException event. Enable interception to suppress the default error modal and stay on this page.',
                        )}
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Button variant={interceptEnabled ? 'default' : 'outline'} size="sm" onClick={toggleIntercept}>
                                    {interceptEnabled ? t('Disable Interception') : t('Enable Interception')}
                                </Button>
                                <Badge variant={interceptEnabled ? 'default' : 'secondary'}>{interceptEnabled ? t('Active') : t('Inactive')}</Badge>
                            </div>
                            <Button variant="outline" size="sm" onClick={triggerUnhandledError}>
                                418 I'm a Teapot
                            </Button>
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text="Without interception, this shows the default error modal. With interception enabled, <plain>event.preventDefault()</plain> suppresses it."
                                    components={{ plain: <code /> }}
                                />
                            </p>
                        </div>
                    </FeatureCard>

                    <EventLogCard
                        entries={entries}
                        onClear={clear}
                        empty={<p className="text-xs text-muted-foreground">{t('Enable interception and trigger an error to see events.')}</p>}
                    />

                    <FeatureCard infoCard className="lg:col-span-2" title={t('API Reference')}>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <CodeBlock
                                title={t('Server-side (handled):')}
                                code={`
                                    // bootstrap/app.php
                                    $exceptions->respond(function (Response $response, Throwable $exception, Request $request) {
                                      if (
                                        ! app()->environment(['local', 'testing'])
                                        && in_array($response->getStatusCode(), [500, 503, 404, 403])
                                      ) {
                                        return Inertia::render('error', ['status' => $response->getStatusCode()])
                                          ->toResponse($request)
                                          ->setStatusCode($response->getStatusCode());
                                      }

                                      if ($response->getStatusCode() === 419) {
                                        Inertia::flash('error', __('The page expired, please try again.'));

                                        return back();
                                      }

                                      // 429: flash message and back(), like 419

                                      return $response;
                                    });
                                `}
                            />
                            <CodeBlock
                                title={t('Client-side (intercepted):')}
                                code={`
                                    router.on('httpException', (event) => {
                                      console.log(event.detail.response)
                                      event.preventDefault()
                                    })
                                `}
                            />
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

HttpExceptions.layout = () => ({
    breadcrumbs: [{ title: 'Error Handling' }, { title: 'HTTP Exceptions' }],
});
