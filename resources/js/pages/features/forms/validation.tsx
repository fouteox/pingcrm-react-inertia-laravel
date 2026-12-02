import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { InputError } from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { submitValidation, submitValidationSecondary } from '@/wayfinder/App/Http/Controllers/Feature/FormController';

export default function Validation() {
    const { t } = useTranslation();

    const primaryForm = useForm({
        name: '',
        email: '',
        age: '',
        website: '',
    });

    function submitPrimary(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        primaryForm.submit(submitValidation(), {
            preserveScroll: true,
        });
    }

    const secondaryForm = useForm({
        title: '',
        body: '',
    });

    function submitSecondary(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        secondaryForm.submit(submitValidationSecondary(), {
            preserveScroll: true,
            errorBag: 'secondaryForm',
        });
    }

    return (
        <>
            <Head title={t('Validation')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Validation" docs="the-basics/validation" controller="app/Http/Controllers/Feature/FormController.php">
                    Error handling patterns. Server-side errors, error bags, and manual error management.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Server-Side Validation"
                        description="Submit an empty form to see server validation errors with custom messages."
                    >
                        <form className="space-y-4" onSubmit={submitPrimary}>
                            <div className="space-y-2">
                                <Label htmlFor="v-name">Name</Label>
                                <Input
                                    id="v-name"
                                    value={primaryForm.data.name}
                                    onChange={(event) => primaryForm.setData('name', event.target.value)}
                                />
                                <InputError message={primaryForm.errors.name} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="v-email">Email</Label>
                                <Input
                                    id="v-email"
                                    type="text"
                                    value={primaryForm.data.email}
                                    onChange={(event) => primaryForm.setData('email', event.target.value)}
                                />
                                <InputError message={primaryForm.errors.email} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="v-age">Age</Label>
                                <Input
                                    id="v-age"
                                    type="number"
                                    value={primaryForm.data.age}
                                    onChange={(event) => primaryForm.setData('age', event.target.value)}
                                />
                                <InputError message={primaryForm.errors.age} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="v-website">Website</Label>
                                <Input
                                    id="v-website"
                                    value={primaryForm.data.website}
                                    onChange={(event) => primaryForm.setData('website', event.target.value)}
                                    placeholder="https://example.com"
                                />
                                <InputError message={primaryForm.errors.website} />
                            </div>

                            <div className="flex items-center gap-2 pt-2">
                                <Button type="submit" disabled={primaryForm.processing}>
                                    {primaryForm.processing ? 'Validating...' : 'Submit'}
                                </Button>
                                <Button type="button" variant="outline" onClick={() => primaryForm.clearErrors()}>
                                    clearErrors()
                                </Button>
                            </div>
                        </form>

                        {primaryForm.hasErrors && (
                            <div className="mt-4 space-y-2">
                                <h4 className="text-sm font-semibold">form.errors</h4>
                                <CodeBlock code={JSON.stringify(primaryForm.errors, null, 2)} />
                            </div>
                        )}
                    </FeatureCard>

                    <FeatureCard
                        title="Error Bags"
                        description={
                            <>
                                When multiple forms share field names, validation errors can bleed between them. The{' '}
                                <code className="rounded bg-muted px-1 py-0.5 text-xs">errorBag</code> option scopes errors under a unique key (
                                <code className="rounded bg-muted px-1 py-0.5 text-xs">page.props.errors.secondaryForm</code>) so each form only
                                displays its own errors. If the backend uses{' '}
                                <code className="rounded bg-muted px-1 py-0.5 text-xs">validateWithBag()</code>, you must specify a matching{' '}
                                <code className="rounded bg-muted px-1 py-0.5 text-xs">errorBag</code> on the frontend so Inertia knows where to find
                                the errors.
                            </>
                        }
                    >
                        <form className="space-y-4" onSubmit={submitSecondary}>
                            <div className="space-y-2">
                                <Label htmlFor="v2-title">Title</Label>
                                <Input
                                    id="v2-title"
                                    value={secondaryForm.data.title}
                                    onChange={(event) => secondaryForm.setData('title', event.target.value)}
                                />
                                <InputError message={secondaryForm.errors.title} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="v2-body">Body (min 10 characters)</Label>
                                <textarea
                                    id="v2-body"
                                    value={secondaryForm.data.body}
                                    onChange={(event) => secondaryForm.setData('body', event.target.value)}
                                    rows={3}
                                    className="flex w-full rounded-md border border-input/60 bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                                />
                                <InputError message={secondaryForm.errors.body} />
                            </div>

                            <Button type="submit" disabled={secondaryForm.processing}>
                                {secondaryForm.processing ? 'Validating...' : 'Submit (Error Bag)'}
                            </Button>
                        </form>

                        {secondaryForm.hasErrors && (
                            <div className="mt-4 space-y-2">
                                <h4 className="text-sm font-semibold">secondaryForm.errors</h4>
                                <CodeBlock code={JSON.stringify(secondaryForm.errors, null, 2)} />
                            </div>
                        )}
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        className="lg:col-span-2"
                        title="Manual Error Management"
                        description="Use setError() and clearErrors() to manage errors programmatically."
                    >
                        <div className="flex flex-wrap gap-2">
                            <Button variant="outline" size="sm" onClick={() => primaryForm.setError('name', 'This name is already taken')}>
                                setError('name', ...)
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                    primaryForm.setError({
                                        email: 'Email is blocked',
                                        website: 'Domain not allowed',
                                    })
                                }
                            >
                                setError({'{ email, website }'})
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => primaryForm.clearErrors('name')}>
                                clearErrors('name')
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => primaryForm.clearErrors('email', 'website')}>
                                clearErrors('email', 'website')
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => primaryForm.clearErrors()}>
                                clearErrors() (all)
                            </Button>
                        </div>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div>
                                <h4 className="mb-2 text-sm font-semibold">Primary Form State</h4>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span>hasErrors</span>
                                        <Badge variant={primaryForm.hasErrors ? 'destructive' : 'secondary'}>{String(primaryForm.hasErrors)}</Badge>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span>isDirty</span>
                                        <Badge variant={primaryForm.isDirty ? 'default' : 'secondary'}>{String(primaryForm.isDirty)}</Badge>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h4 className="mb-2 text-sm font-semibold">Secondary Form State</h4>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span>hasErrors</span>
                                        <Badge variant={secondaryForm.hasErrors ? 'destructive' : 'secondary'}>
                                            {String(secondaryForm.hasErrors)}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span>isDirty</span>
                                        <Badge variant={secondaryForm.isDirty ? 'default' : 'secondary'}>{String(secondaryForm.isDirty)}</Badge>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

Validation.layout = () => ({
    breadcrumbs: [{ title: 'Forms' }, { title: 'Validation' }],
});
