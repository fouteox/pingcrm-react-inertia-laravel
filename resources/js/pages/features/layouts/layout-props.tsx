import { Head, resetLayoutProps, setLayoutProps } from '@inertiajs/react';
import { useState } from 'react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import fr from './layout-props.fr';

export default function LayoutProps() {
    const { t } = usePageTranslation(fr);
    const [subtitle, setSubtitle] = useState('');

    function apply(value: string) {
        if (value) {
            setLayoutProps({ subtitle: value });
        }
    }

    function applyPreset(value: string) {
        setSubtitle(value);
        apply(value);
    }

    function reset() {
        setSubtitle('');
        resetLayoutProps();
    }

    return (
        <>
            <Head title={t('Layout Props')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Layout Props"
                    docs="the-basics/layouts#layout-props"
                    controller="app/Http/Controllers/Feature/LayoutController.php"
                >
                    <Rich text="Pass data from pages to layouts with <code>setLayoutProps()</code> and regular component props." />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('setLayoutProps()')}
                        description={t('Type a subtitle and click Apply. A banner appears below the breadcrumbs.')}
                    >
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="subtitle">{t('Subtitle')}</Label>
                                <div className="flex gap-2">
                                    <Input
                                        id="subtitle"
                                        value={subtitle}
                                        onChange={(event) => setSubtitle(event.target.value)}
                                        onKeyUp={(event) => {
                                            if (event.key === 'Enter') {
                                                apply(subtitle);
                                            }
                                        }}
                                        placeholder={t('Enter a subtitle...')}
                                    />
                                    <Button onClick={() => apply(subtitle)}>{t('Apply')}</Button>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={() => applyPreset(t('Welcome back!'))}>
                                    {t('"Welcome back!"')}
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => applyPreset(t('Maintenance scheduled tonight'))}>
                                    {t('"Maintenance..."')}
                                </Button>
                                <Button variant="outline" size="sm" onClick={reset}>
                                    {t('Reset')}
                                </Button>
                            </div>

                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text="The layout declares a <plain>subtitle</plain> prop with a default value. Pages override it with <plain>setLayoutProps()</plain>. Dynamic props auto-reset on navigation."
                                    components={{ plain: <code /> }}
                                />
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('API Reference')} description={t('The complete layout props API.')}>
                        <div className="space-y-3">
                            <div className="space-y-2">
                                <CodeBlock
                                    title={t('In Layout:')}
                                    code={`
                                        function AppLayout({
                                          children,
                                          subtitle = '',
                                        }) {
                                          // ...
                                        }
                                    `}
                                />
                                <CodeBlock
                                    title={t('In Page:')}
                                    code={`
                                        setLayoutProps({
                                          subtitle: 'Custom subtitle',
                                        })
                                    `}
                                />
                                <CodeBlock title={t('Reset:')} code="resetLayoutProps()" />
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

LayoutProps.layout = () => ({
    breadcrumbs: [{ title: 'Layouts & Head' }, { title: 'Layout Props' }],
});
