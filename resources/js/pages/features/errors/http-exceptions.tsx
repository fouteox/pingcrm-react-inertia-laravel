import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { EventLogCard, useEventLog } from '@/components/event-log';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    httpException403,
    httpException404,
    httpException500,
    httpExceptionUnhandled,
} from '@/wayfinder/App/Http/Controllers/Feature/NetworkErrorController';

export default function HttpExceptions() {
    const { t } = useTranslation();
    const { entries, log, clear } = useEventLog();
    const [interceptEnabled, setInterceptEnabled] = useState(false);

    useEffect(() => {
        if (!interceptEnabled) {
            return;
        }

        return router.on('httpException', (event) => {
            event.preventDefault();
            log(`Intercepted HTTP ${event.detail.response.status}. Default error modal suppressed.`);
        });
    }, [interceptEnabled, log]);

    function toggleIntercept() {
        log(interceptEnabled ? 'Global httpException listener removed' : 'Global httpException listener registered');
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
                    log(`onHttpException callback fired: HTTP ${response.status}`);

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
                    Errors handled by the <code className="text-xs">$exceptions-&gt;respond()</code> callback of{' '}
                    <code className="text-xs">bootstrap/app.php</code> render as full Inertia pages. Unhandled errors can be intercepted client-side
                    with <code className="text-xs">onHttpException</code>.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Server-Handled Errors"
                        description={
                            <>
                                These status codes are handled by the <code className="text-xs">respond()</code> callback and render the{' '}
                                <code className="text-xs">error</code> page component. Use your browser's back button to return. In the local and
                                testing environments the callback skips them, so Laravel returns its own error page and Inertia shows it in a modal.
                            </>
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
                        title="Client-Side Interception"
                        description="Errors NOT handled server-side trigger the httpException event. Enable interception to suppress the default error modal and stay on this page."
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Button variant={interceptEnabled ? 'default' : 'outline'} size="sm" onClick={toggleIntercept}>
                                    {interceptEnabled ? 'Disable' : 'Enable'} Interception
                                </Button>
                                <Badge variant={interceptEnabled ? 'default' : 'secondary'}>{interceptEnabled ? 'Active' : 'Inactive'}</Badge>
                            </div>
                            <Button variant="outline" size="sm" onClick={triggerUnhandledError}>
                                418 I'm a Teapot
                            </Button>
                            <p className="text-xs text-muted-foreground">
                                Without interception, this shows the default error modal. With interception enabled,{' '}
                                <code>event.preventDefault()</code> suppresses it.
                            </p>
                        </div>
                    </FeatureCard>

                    <EventLogCard
                        entries={entries}
                        onClear={clear}
                        empty={<p className="text-xs text-muted-foreground">Enable interception and trigger an error to see events.</p>}
                    />

                    <FeatureCard infoCard className="lg:col-span-2" title="API Reference">
                        <div className="grid gap-3 sm:grid-cols-2">
                            <CodeBlock
                                title="Server-side (handled):"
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
                                title="Client-side (intercepted):"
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
