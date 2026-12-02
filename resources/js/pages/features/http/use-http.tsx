import { Head, useHttp } from '@inertiajs/react';
import { useState } from 'react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { useHttpApi } from '@/wayfinder/App/Http/Controllers/Feature/HttpController';
import fr from './use-http.fr';

type ApiResponse = {
    message: string;
    timestamp: string;
};

export default function UseHttp() {
    const { t } = usePageTranslation(fr);

    const http = useHttp<{ name: string }, ApiResponse>({ name: '' });
    const [response, setResponse] = useState<ApiResponse | null>(null);
    const [cancelled, setCancelled] = useState(false);

    function submitForm() {
        setCancelled(false);

        http.post(useHttpApi.url(), {
            onSuccess: (data) => setResponse(data),
        }).catch((error: unknown) => {
            // Annuler rejette la promesse : ce rejet attendu ne doit pas finir en erreur non gérée dans la console.
            if (!(error instanceof Error && error.name === 'HttpCancelledError')) {
                throw error;
            }
        });
    }

    function cancelRequest() {
        http.cancel();
        setCancelled(true);
    }

    return (
        <>
            <Head title={t('useHttp')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="useHttp" docs="the-basics/http-requests" controller="app/Http/Controllers/Feature/HttpController.php">
                    <Rich text="Non-Inertia HTTP requests with <code>useHttp()</code>. Like <code>useForm()</code> but returns JSON, no page visit." />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title={t('API Request Demo')} description={t('Send a POST request to a JSON endpoint. No page navigation occurs.')}>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">{t('Your Name')}</Label>
                                <Input
                                    id="name"
                                    value={http.data.name}
                                    onChange={(event) => http.setData('name', event.target.value)}
                                    placeholder={t('Enter your name...')}
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <Button size="sm" disabled={http.processing} onClick={submitForm}>
                                    {http.processing ? t('Sending...') : t('Send Request')}
                                </Button>
                                {http.processing && (
                                    <Button variant="destructive" size="sm" onClick={cancelRequest}>
                                        {t('Cancel')}
                                    </Button>
                                )}
                                {cancelled && <span className="text-sm text-muted-foreground">{t('Request cancelled')}</span>}
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        title={t('Reactive State')}
                        description={<Rich text="All the state properties from <code>useHttp()</code>." />}
                    >
                        <div className="space-y-2 text-sm">
                            <div className="flex items-center justify-between">
                                <span>processing</span>
                                <Badge variant={http.processing ? 'default' : 'secondary'}>{String(http.processing)}</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span>isDirty</span>
                                <Badge variant={http.isDirty ? 'default' : 'secondary'}>{String(http.isDirty)}</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span>wasSuccessful</span>
                                <Badge variant={http.wasSuccessful ? 'default' : 'secondary'}>{String(http.wasSuccessful)}</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span>recentlySuccessful</span>
                                <Badge variant={http.recentlySuccessful ? 'default' : 'secondary'}>{String(http.recentlySuccessful)}</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span>hasErrors</span>
                                <Badge variant={http.hasErrors ? 'destructive' : 'secondary'}>{String(http.hasErrors)}</Badge>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('Response')} description={t('The JSON response from the API endpoint.')}>
                        {response ? (
                            <CodeBlock code={JSON.stringify(response, null, 2)} />
                        ) : (
                            <p className="text-xs text-muted-foreground">{t('Send a request to see the response.')}</p>
                        )}
                    </FeatureCard>

                    <FeatureCard infoCard title={t('useHttp vs useForm')} description={t('When to use which.')}>
                        <div className="space-y-3 text-xs">
                            <div className="rounded-md border border-black/10 p-2 dark:border-white/10">
                                <p className="font-semibold">useForm()</p>
                                <p className="text-muted-foreground">
                                    {t('Triggers Inertia page visits. Server returns Inertia responses. Page component gets swapped.')}
                                </p>
                            </div>
                            <div className="rounded-md border-2 border-primary p-2">
                                <p className="font-semibold">useHttp()</p>
                                <p className="text-muted-foreground">
                                    {t(
                                        'Plain HTTP requests. Server returns JSON. No page navigation. Great for API endpoints, toggles, status checks.',
                                    )}
                                </p>
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

UseHttp.layout = () => ({
    breadcrumbs: [{ title: 'HTTP' }, { title: 'useHttp' }],
});
