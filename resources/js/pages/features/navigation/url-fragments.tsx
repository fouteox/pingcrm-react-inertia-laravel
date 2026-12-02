import { Head, Link, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import * as urlFragments from '@/wayfinder/routes/features/navigation/url-fragments';

type UrlFragmentsPageProps = {
    timestamp: string;
    redirectedFrom?: string;
};

function hashRedirectGet() {
    router.get(urlFragments.redirectHash.url());
}

function hashRedirectPost() {
    router.post(urlFragments.redirectHash.url());
}

function preserveFragmentVisit() {
    router.visit(`${urlFragments.preserveRedirect.url()}#my-fragment`);
}

export default function UrlFragments({ timestamp, redirectedFrom }: UrlFragmentsPageProps) {
    const { t } = useTranslation();
    const currentUrl = usePage().url;

    return (
        <>
            <Head title={t('URL Fragments')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="URL Fragments"
                    docs="the-basics/redirects#preserving-fragments"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    Hash fragment support in redirects. Server-directed fragments and client-side fragment preservation.
                </FeatureHeader>

                <FeatureCard title="Current URL" description="The current page URL including any hash fragment.">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <Badge variant="outline" className="font-mono text-xs">
                                {currentUrl}
                            </Badge>
                            {redirectedFrom && (
                                <Badge variant="default" className="text-xs">
                                    Redirected via {redirectedFrom}
                                </Badge>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Timestamp:</span>
                            <Badge variant="secondary" className="font-mono text-xs">
                                {timestamp}
                            </Badge>
                        </div>
                    </div>
                </FeatureCard>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Hash Fragment Redirect"
                        description="Server redirects to a URL with a hash fragment. The middleware detects the fragment and ensures Inertia navigates to the correct URL including the hash."
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button onClick={hashRedirectGet}>GET Redirect with #hash</Button>
                                <Button variant="outline" onClick={hashRedirectPost}>
                                    POST Redirect with #hash
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                The server redirects to <code className="font-mono">/url-fragments#server-section</code>. Check the URL bar after
                                clicking.
                            </p>
                            <CodeBlock
                                title="Server"
                                code={`
                                    return redirect('/page#section');
                                    // Middleware detects the hash fragment
                                    // Ensures the client navigates to the
                                    // URL with the fragment intact
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Preserve Fragment"
                        description={
                            <>
                                Navigate with a hash fragment through a server redirect. <code className="text-xs">preserveFragment()</code> keeps the
                                client-side fragment intact on the final URL.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button onClick={preserveFragmentVisit}>Visit with #my-fragment</Button>
                                <Link
                                    href={`${urlFragments.preserveRedirect.url()}#link-fragment`}
                                    className="inline-flex h-9 items-center justify-center rounded-md border border-black/10 bg-background px-4 text-sm font-medium hover:bg-accent hover:text-accent-foreground dark:border-white/10"
                                >
                                    Link with #link-fragment
                                </Link>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                The server redirects to a different URL, but the original hash fragment survives.
                            </p>
                            <CodeBlock
                                title="Server"
                                code={`
                                    // Redirect source
                                    return redirect('/target')
                                        ->preserveFragment();

                                    // Target page responds normally
                                    // Client applies #fragment from original URL
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        id="server-section"
                        title="Server Section"
                        description={
                            <>
                                This card has <code className="text-xs">id="server-section"</code>. The hash redirect scrolls here.
                            </>
                        }
                    >
                        <p className="text-sm text-muted-foreground">
                            If you arrived via the hash redirect buttons above, the URL should contain{' '}
                            <code className="font-mono text-xs">#server-section</code> and the browser scrolled to this card.
                        </p>
                    </FeatureCard>

                    <FeatureCard infoCard title="Key Differences">
                        <div className="space-y-3 text-xs">
                            <div className="rounded-md border border-black/10 p-2 dark:border-white/10">
                                <p className="font-semibold">Hash Fragment Redirect</p>
                                <p className="text-muted-foreground">
                                    The <em>server</em> decides the hash fragment. Redirect response includes <code>#section</code> in the URL.
                                    Middleware converts to SPA visit.
                                </p>
                            </div>
                            <div className="rounded-md border-2 border-primary p-2">
                                <p className="font-semibold">preserveFragment</p>
                                <p className="text-muted-foreground">
                                    The <em>client</em> supplies the hash fragment. The server calls <code>-&gt;preserveFragment()</code> on the
                                    redirect to keep the original fragment on the final URL.
                                </p>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard className="lg:col-span-2" title="API Reference">
                        <div className="grid gap-3 sm:grid-cols-3">
                            <CodeBlock
                                title="Hash Redirect (server)"
                                code={`
                                    // Standard Laravel redirect
                                    return redirect('/page#hash');

                                    // Middleware auto-detects hash
                                    // and navigates to the URL
                                    // with the fragment intact
                                `}
                            />
                            <CodeBlock
                                title="preserveFragment (server)"
                                code={`
                                    return redirect('/target')
                                        ->preserveFragment();

                                    // Stores flag in session
                                    // Target page includes
                                    // preserveFragment: true
                                `}
                            />
                            <CodeBlock
                                title="Client usage"
                                code={`
                                    // Hash redirect. Automatic
                                    router.get('/redirect-with-hash')

                                    // preserveFragment
                                    router.visit('/redirect#frag')
                                    // #frag survives the redirect
                                `}
                            />
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

UrlFragments.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'URL Fragments' }],
});
