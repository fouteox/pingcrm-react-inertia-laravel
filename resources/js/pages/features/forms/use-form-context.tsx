import { Form, Head } from '@inertiajs/react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { FormContextField } from '@/components/form-context-field';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { submitFormComponent } from '@/wayfinder/App/Http/Controllers/Feature/FormController';
import fr from './use-form-context.fr';

const PILL_CODE = { code: <code className="rounded bg-muted px-1 py-0.5 text-xs" /> };

export default function UseFormContext() {
    const { t } = usePageTranslation(fr);

    return (
        <>
            <Head title={t('useFormContext')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="useFormContext"
                    docs="the-basics/forms#form-context"
                    controller="app/Http/Controllers/Feature/FormController.php"
                >
                    <Rich text="Access parent <code>&lt;Form&gt;</code> state from deeply nested child components. No prop drilling needed." />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('Parent Form')}
                        description={
                            <Rich text="The <code>&lt;Form&gt;</code> wraps child <code>FormContextField</code> components that use <code>useFormContext()</code> to access form state." />
                        }
                    >
                        <Form {...submitFormComponent.form()} className="space-y-4">
                            {({ processing, isDirty, hasErrors, recentlySuccessful, validating }) => (
                                <>
                                    {/* SimpleFormRequest exige un rôle, que la démo ne propose pas de saisir. */}
                                    <input type="hidden" name="role" value="developer" />

                                    <FormContextField name="name" label={t('Name')} placeholder={t('Enter your name...')} />
                                    <FormContextField name="email" label={t('Email')} type="text" placeholder="you@example.com" />
                                    <FormContextField name="bio" label={t('Bio')} placeholder={t('Tell us about yourself...')} />

                                    <div className="flex items-center gap-2 pt-2">
                                        <Button type="submit" disabled={processing}>
                                            {processing ? t('Submitting...') : t('Submit')}
                                        </Button>
                                        {isDirty && <span className="text-sm text-muted-foreground">{t('Unsaved changes')}</span>}
                                        {recentlySuccessful && <span className="text-sm text-green-600">{t('Saved!')}</span>}
                                    </div>

                                    <div className="mt-4 space-y-3 rounded-md border border-black/10 p-4 dark:border-white/10">
                                        <h3 className="text-sm font-semibold">{t('Parent Render Props')}</h3>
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
                        <FeatureCard infoCard title={t('How It Works')}>
                            <div className="space-y-3 text-sm text-muted-foreground">
                                <p>
                                    <Rich
                                        text="<strong>1.</strong> The parent renders a <code>&lt;Form&gt;</code> component."
                                        components={PILL_CODE}
                                    />
                                </p>
                                <p>
                                    <Rich
                                        text="<strong>2.</strong> Child components call <code>useFormContext()</code> to access the same form state."
                                        components={PILL_CODE}
                                    />
                                </p>
                                <p>
                                    <Rich text="<strong>3.</strong> No props need to be passed. Context is provided automatically via React context." />
                                </p>
                                <p>
                                    <Rich
                                        text="<strong>4.</strong> Children can read <code>errors</code>, <code>processing</code>, <code>isDirty</code>, and call <code>validate()</code> / <code>touch()</code>."
                                        components={PILL_CODE}
                                    />
                                </p>
                            </div>
                        </FeatureCard>

                        <FeatureCard infoCard title={t('API Reference')}>
                            <div className="space-y-3">
                                <CodeBlock
                                    title={t('Child Component')}
                                    code={`
                                        import { useFormContext } from '@inertiajs/react'

                                        const form = useFormContext()
                                        // form.errors, form.processing, form.isDirty
                                        // form.validate('field'), form.touch('field')
                                    `}
                                />
                                <CodeBlock
                                    title={t('Returns undefined outside Form')}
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
