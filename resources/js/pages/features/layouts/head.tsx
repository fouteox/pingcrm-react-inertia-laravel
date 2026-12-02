import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import fr from './head.fr';

// Même calcul que le gabarit de titre de app.tsx, pour citer le vrai nom de l'application.
const appName = import.meta.env.VITE_APP_NAME || 'Ping CRM';

export default function HeadComponent() {
    const { t } = usePageTranslation(fr);
    const [dynamicTitle, setDynamicTitle] = useState(() => t('Head Component'));
    const [metaDescription, setMetaDescription] = useState(() => t('Document head management with Inertia.js'));

    return (
        <>
            <Head title={dynamicTitle}>
                <meta head-key="description" name="description" content={metaDescription} />
                <meta head-key="og:title" property="og:title" content={dynamicTitle} />
            </Head>

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Head Component"
                    docs="the-basics/title-and-meta#head-component"
                    controller="app/Http/Controllers/Feature/LayoutController.php"
                >
                    <Rich text={'Document <code>&lt;head&gt;</code> management with <code>&lt;Head&gt;</code> for titles, meta tags, and more.'} />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title={t('Dynamic Title')} description={t('Change the page title and watch the browser tab update in real time.')}>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">{t('Page Title')}</Label>
                                <Input
                                    id="title"
                                    value={dynamicTitle}
                                    onChange={(event) => setDynamicTitle(event.target.value)}
                                    placeholder={t('Enter a title...')}
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">{t('Current:')}</span>
                                <Badge variant="secondary">{dynamicTitle}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{t('Check the browser tab. The title updates reactively.')}</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title={t('Meta Tags')} description={t('Manage meta description, OG tags, and more.')}>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="description">{t('Meta Description')}</Label>
                                <Input
                                    id="description"
                                    value={metaDescription}
                                    onChange={(event) => setMetaDescription(event.target.value)}
                                    placeholder={t('Enter a description...')}
                                />
                            </div>
                            <CodeBlock
                                title={t('Current meta tags:')}
                                code={[
                                    '<meta name="description"',
                                    `  content="${metaDescription}" />`,
                                    '<meta property="og:title"',
                                    `  content="${dynamicTitle}" />`,
                                ].join('\n')}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        title={t('Title Template')}
                        description={<Rich text="Global title formatting via <code>createInertiaApp</code>." />}
                    >
                        <div className="space-y-3">
                            <CodeBlock
                                code={`
                                    createInertiaApp({
                                      title: (title) =>
                                        title ? \`\${title} - \${appName}\` : appName,
                                    })
                                `}
                            />
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text={
                                        'This app uses the template above. So <plain>&lt;Head title="Home" /&gt;</plain> becomes <plain>"Home - {{appName}}"</plain> in the browser tab.'
                                    }
                                    components={{ plain: <code /> }}
                                    values={{ appName }}
                                />
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        title={t('Tag Deduplication')}
                        description={<Rich text="Use <code>head-key</code> to prevent duplicate tags." />}
                    >
                        <div className="space-y-3">
                            <CodeBlock
                                title={t('Layout sets defaults:')}
                                code={`
                                    <Head>
                                      <meta head-key="description"
                                        content="Default" />
                                    </Head>
                                `}
                            />
                            <CodeBlock
                                title={t('Page overrides:')}
                                code={`
                                    <Head>
                                      <meta head-key="description"
                                        content="Page-specific" />
                                    </Head>
                                `}
                            />
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text="Only one tag with the same <plain>head-key</plain> renders. The page-level tag wins."
                                    components={{ plain: <code /> }}
                                />
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard className="lg:col-span-2" title={t('API Reference')}>
                        <div className="grid gap-3 sm:grid-cols-3">
                            <CodeBlock title={t('Title shorthand')} code={`<Head title="My Page" />`} />
                            <CodeBlock
                                title={t('Full control')}
                                code={`
                                    <Head>
                                      <title>My Page</title>
                                      <meta ... />
                                    </Head>
                                `}
                            />
                            <CodeBlock title={t('Reset on unmount')} code={t('When a page unmounts,\nits Head tags are removed\nautomatically.')} />
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

HeadComponent.layout = () => ({
    breadcrumbs: [{ title: 'Layouts & Head' }, { title: 'Head Component' }],
});
