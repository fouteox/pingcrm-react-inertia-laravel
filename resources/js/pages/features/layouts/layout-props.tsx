import { Head, resetLayoutProps, setLayoutProps } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function LayoutProps() {
    const { t } = useTranslation();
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
                    Pass data from pages to layouts with <code className="text-xs">setLayoutProps()</code> and regular component props.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title="setLayoutProps()" description="Type a subtitle and click Apply. A banner appears below the breadcrumbs.">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="subtitle">Subtitle</Label>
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
                                        placeholder="Enter a subtitle..."
                                    />
                                    <Button onClick={() => apply(subtitle)}>Apply</Button>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={() => applyPreset('Welcome back!')}>
                                    "Welcome back!"
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => applyPreset('Maintenance scheduled tonight')}>
                                    "Maintenance..."
                                </Button>
                                <Button variant="outline" size="sm" onClick={reset}>
                                    Reset
                                </Button>
                            </div>

                            <p className="text-xs text-muted-foreground">
                                The layout declares a <code>subtitle</code> prop with a default value. Pages override it with{' '}
                                <code>setLayoutProps()</code>. Dynamic props auto-reset on navigation.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title="API Reference" description="The complete layout props API.">
                        <div className="space-y-3">
                            <div className="space-y-2">
                                <CodeBlock
                                    title="In Layout:"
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
                                    title="In Page:"
                                    code={`
                                        setLayoutProps({
                                          subtitle: 'Custom subtitle',
                                        })
                                    `}
                                />
                                <CodeBlock title="Reset:" code="resetLayoutProps()" />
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
