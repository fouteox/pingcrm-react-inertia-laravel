import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { preserveState } from '@/wayfinder/App/Http/Controllers/Feature/NavigationController';
import fr from './preserve-state.fr';

type PreserveStatePageProps = {
    serverCounter: number;
    timestamp: string;
};

const OUTLINE_LINK =
    'inline-flex items-center rounded-md border border-black/10 bg-background px-3 py-1.5 text-sm hover:bg-accent dark:border-white/10';

export default function PreserveState({ serverCounter, timestamp }: PreserveStatePageProps) {
    const { t } = usePageTranslation(fr);

    const [localCounter, setLocalCounter] = useState(0);
    const [textInput, setTextInput] = useState('');

    return (
        <>
            <Head title={t('Preserve State')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Preserve State"
                    docs="the-basics/manual-visits#state-preservation"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    {t('Compare navigation with and without preserveState to see how local component state behaves.')}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('Local Component State')}
                        description={t('These values live in the React component. They reset on full re-render.')}
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="text-sm font-medium">{t('Counter:')}</span>
                                <Badge variant="outline" className="min-w-10 justify-center text-lg tabular-nums">
                                    {localCounter}
                                </Badge>
                                <Button size="sm" onClick={() => setLocalCounter((count) => count + 1)}>
                                    +1
                                </Button>
                                <Button size="sm" variant="outline" onClick={() => setLocalCounter(0)}>
                                    {t('Reset')}
                                </Button>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="text-input">{t('Text input:')}</Label>
                                <Input
                                    id="text-input"
                                    value={textInput}
                                    onChange={(event) => setTextInput(event.target.value)}
                                    placeholder={t('Type something here...')}
                                />
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('Server Props')} description={t('These come from the server and always update.')}>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">serverCounter</span>
                                <Badge variant="secondary">{serverCounter}</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">timestamp</span>
                                <Badge variant="secondary">{timestamp}</Badge>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        className="lg:col-span-2"
                        title={t('Try It')}
                        description={
                            <Rich
                                text="Increment the counter and type some text, then click each button below. Notice how <code>preserveState</code> keeps local state while still updating server props."
                                components={{ code: <code className="rounded bg-muted px-1 py-0.5 text-xs" /> }}
                            />
                        }
                    >
                        <div className="flex flex-wrap gap-3">
                            <div className="space-y-1">
                                <Button variant="destructive" onClick={() => router.visit(preserveState())}>
                                    {t('Without preserveState')}
                                </Button>
                                <p className="text-xs text-muted-foreground">{t('Counter & input reset to defaults.')}</p>
                            </div>
                            <div className="space-y-1">
                                <Button onClick={() => router.visit(preserveState(), { preserveState: true })}>
                                    {t('With preserveState: true')}
                                </Button>
                                <p className="text-xs text-muted-foreground">{t('Counter & input are preserved.')}</p>
                            </div>
                            <div className="space-y-1">
                                <Button variant="secondary" onClick={() => router.reload()}>
                                    router.reload()
                                </Button>
                                <p className="text-xs text-muted-foreground">{t('Reload preserves state by default.')}</p>
                            </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-3">
                            <div className="space-y-1">
                                <Link href={preserveState()} className={OUTLINE_LINK}>
                                    {t('<Link> (no preserveState)')}
                                </Link>
                                <p className="text-xs text-muted-foreground">{t('State resets.')}</p>
                            </div>
                            <div className="space-y-1">
                                <Link href={preserveState()} preserveState className={OUTLINE_LINK}>
                                    &lt;Link preserveState&gt;
                                </Link>
                                <p className="text-xs text-muted-foreground">{t('State preserved.')}</p>
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

PreserveState.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'Preserve State' }],
});
