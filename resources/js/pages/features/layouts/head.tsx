import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Même calcul que le gabarit de titre de app.tsx, pour citer le vrai nom de l'application.
const appName = import.meta.env.VITE_APP_NAME || 'Ping CRM';

export default function HeadComponent() {
    const { t } = useTranslation();
    const [dynamicTitle, setDynamicTitle] = useState(() => t('Head Component'));
    const [metaDescription, setMetaDescription] = useState('Document head management with Inertia.js');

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
                    Document <code className="text-xs">&lt;head&gt;</code> management with <code className="text-xs">&lt;Head&gt;</code> for titles,
                    meta tags, and more.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title="Dynamic Title" description="Change the page title and watch the browser tab update in real time.">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Page Title</Label>
                                <Input
                                    id="title"
                                    value={dynamicTitle}
                                    onChange={(event) => setDynamicTitle(event.target.value)}
                                    placeholder="Enter a title..."
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">Current:</span>
                                <Badge variant="secondary">{dynamicTitle}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">Check the browser tab. The title updates reactively.</p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard title="Meta Tags" description="Manage meta description, OG tags, and more.">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="description">Meta Description</Label>
                                <Input
                                    id="description"
                                    value={metaDescription}
                                    onChange={(event) => setMetaDescription(event.target.value)}
                                    placeholder="Enter a description..."
                                />
                            </div>
                            <CodeBlock
                                title="Current meta tags:"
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
                        title="Title Template"
                        description={
                            <>
                                Global title formatting via <code className="text-xs">createInertiaApp</code>.
                            </>
                        }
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
                                This app uses the template above. So <code>&lt;Head title="Home" /&gt;</code> becomes <code>"Home - {appName}"</code>{' '}
                                in the browser tab.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        title="Tag Deduplication"
                        description={
                            <>
                                Use <code className="text-xs">head-key</code> to prevent duplicate tags.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <CodeBlock
                                title="Layout sets defaults:"
                                code={`
                                    <Head>
                                      <meta head-key="description"
                                        content="Default" />
                                    </Head>
                                `}
                            />
                            <CodeBlock
                                title="Page overrides:"
                                code={`
                                    <Head>
                                      <meta head-key="description"
                                        content="Page-specific" />
                                    </Head>
                                `}
                            />
                            <p className="text-xs text-muted-foreground">
                                Only one tag with the same <code>head-key</code> renders. The page-level tag wins.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard className="lg:col-span-2" title="API Reference">
                        <div className="grid gap-3 sm:grid-cols-3">
                            <CodeBlock title="Title shorthand" code={`<Head title="My Page" />`} />
                            <CodeBlock
                                title="Full control"
                                code={`
                                    <Head>
                                      <title>My Page</title>
                                      <meta ... />
                                    </Head>
                                `}
                            />
                            <CodeBlock
                                title="Reset on unmount"
                                code={`
                                    When a page unmounts,
                                    its Head tags are removed
                                    automatically.
                                `}
                            />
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
