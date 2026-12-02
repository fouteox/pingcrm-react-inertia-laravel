import { Form, Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { FormContextField } from '@/components/form-context-field';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { submitFormComponent } from '@/wayfinder/App/Http/Controllers/Feature/FormController';

export default function UseFormContext() {
    const { t } = useTranslation();

    return (
        <>
            <Head title={t('useFormContext')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="useFormContext"
                    docs="the-basics/forms#form-context"
                    controller="app/Http/Controllers/Feature/FormController.php"
                >
                    Access parent <code className="text-xs">&lt;Form&gt;</code> state from deeply nested child components. No prop drilling needed.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Parent Form"
                        description={
                            <>
                                The <code className="text-xs">&lt;Form&gt;</code> wraps child <code className="text-xs">FormContextField</code>{' '}
                                components that use <code className="text-xs">useFormContext()</code> to access form state.
                            </>
                        }
                    >
                        <Form {...submitFormComponent.form()} className="space-y-4">
                            {({ processing, isDirty, hasErrors, recentlySuccessful, validating }) => (
                                <>
                                    {/* SimpleFormRequest exige un rôle, que la démo ne propose pas de saisir. */}
                                    <input type="hidden" name="role" value="developer" />

                                    <FormContextField name="name" label="Name" placeholder="Enter your name..." />
                                    <FormContextField name="email" label="Email" type="text" placeholder="you@example.com" />
                                    <FormContextField name="bio" label="Bio" placeholder="Tell us about yourself..." />

                                    <div className="flex items-center gap-2 pt-2">
                                        <Button type="submit" disabled={processing}>
                                            {processing ? 'Submitting...' : 'Submit'}
                                        </Button>
                                        {isDirty && <span className="text-sm text-muted-foreground">Unsaved changes</span>}
                                        {recentlySuccessful && <span className="text-sm text-green-600">Saved!</span>}
                                    </div>

                                    <div className="mt-4 space-y-3 rounded-md border border-black/10 p-4 dark:border-white/10">
                                        <h3 className="text-sm font-semibold">Parent Render Props</h3>
                                        <div className="grid grid-cols-2 gap-2 text-sm">
                                            <div className="flex items-center justify-between">
                                                <span>processing</span>
                                                <Badge variant={processing ? 'default' : 'secondary'} className="text-xs">
                                                    {String(processing)}
                                                </Badge>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span>isDirty</span>
                                                <Badge variant={isDirty ? 'default' : 'secondary'} className="text-xs">
                                                    {String(isDirty)}
                                                </Badge>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span>hasErrors</span>
                                                <Badge variant={hasErrors ? 'destructive' : 'secondary'} className="text-xs">
                                                    {String(hasErrors)}
                                                </Badge>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span>validating</span>
                                                <Badge variant={validating ? 'default' : 'secondary'} className="text-xs">
                                                    {String(validating)}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </Form>
                    </FeatureCard>

                    <div className="space-y-6">
                        <FeatureCard infoCard title="How It Works">
                            <div className="space-y-3 text-sm text-muted-foreground">
                                <p>
                                    <strong>1.</strong> The parent renders a{' '}
                                    <code className="rounded bg-muted px-1 py-0.5 text-xs">&lt;Form&gt;</code> component.
                                </p>
                                <p>
                                    <strong>2.</strong> Child components call{' '}
                                    <code className="rounded bg-muted px-1 py-0.5 text-xs">useFormContext()</code> to access the same form state.
                                </p>
                                <p>
                                    <strong>3.</strong> No props need to be passed. Context is provided automatically via React context.
                                </p>
                                <p>
                                    <strong>4.</strong> Children can read <code className="rounded bg-muted px-1 py-0.5 text-xs">errors</code>,{' '}
                                    <code className="rounded bg-muted px-1 py-0.5 text-xs">processing</code>,{' '}
                                    <code className="rounded bg-muted px-1 py-0.5 text-xs">isDirty</code>, and call{' '}
                                    <code className="rounded bg-muted px-1 py-0.5 text-xs">validate()</code> /{' '}
                                    <code className="rounded bg-muted px-1 py-0.5 text-xs">touch()</code>.
                                </p>
                            </div>
                        </FeatureCard>

                        <FeatureCard infoCard title="API Reference">
                            <div className="space-y-3">
                                <CodeBlock
                                    title="Child Component"
                                    code={`
                                        import { useFormContext } from '@inertiajs/react'

                                        const form = useFormContext()
                                        // form.errors, form.processing, form.isDirty
                                        // form.validate('field'), form.touch('field')
                                    `}
                                />
                                <CodeBlock
                                    title="Returns undefined outside Form"
                                    code={`
                                        const form = useFormContext()
                                        // Returns undefined if not inside a <Form>
                                    `}
                                />
                            </div>
                        </FeatureCard>
                    </div>
                </div>
            </div>
        </>
    );
}

UseFormContext.layout = () => ({
    breadcrumbs: [{ title: 'Forms' }, { title: 'useFormContext' }],
});
