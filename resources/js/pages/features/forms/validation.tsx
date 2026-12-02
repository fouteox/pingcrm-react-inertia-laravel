import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { InputError } from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { submitValidation, submitValidationSecondary } from '@/wayfinder/App/Http/Controllers/Feature/FormController';
import fr from './validation.fr';

export default function Validation() {
    const { t } = usePageTranslation(fr);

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
                    {t('Error handling patterns. Server-side errors, error bags, and manual error management.')}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('Server-Side Validation')}
                        description={t('Submit an empty form to see server validation errors with custom messages.')}
                    >
                        <form className="space-y-4" onSubmit={submitPrimary}>
                            <div className="space-y-2">
                                <Label htmlFor="v-name">{t('Name')}</Label>
                                <Input
                                    id="v-name"
                                    value={primaryForm.data.name}
                                    onChange={(event) => primaryForm.setData('name', event.target.value)}
                                />
                                <InputError message={primaryForm.errors.name} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="v-email">{t('Email')}</Label>
                                <Input
                                    id="v-email"
                                    type="text"
                                    value={primaryForm.data.email}
                                    onChange={(event) => primaryForm.setData('email', event.target.value)}
                                />
                                <InputError message={primaryForm.errors.email} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="v-age">{t('Age')}</Label>
                                <Input
                                    id="v-age"
                                    type="number"
                                    value={primaryForm.data.age}
                                    onChange={(event) => primaryForm.setData('age', event.target.value)}
                                />
                                <InputError message={primaryForm.errors.age} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="v-website">{t('Website')}</Label>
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
                                    {primaryForm.processing ? t('Validating...') : t('Submit')}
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
                        title={t('Error Bags')}
                        description={
                            <Rich
                                text="When multiple forms share field names, validation errors can bleed between them. The <pill>errorBag</pill> option scopes errors under a unique key (<pill>page.props.errors.secondaryForm</pill>) so each form only displays its own errors. If the backend uses <pill>validateWithBag()</pill>, you must specify a matching <pill>errorBag</pill> on the frontend so Inertia knows where to find the errors."
                                components={{ pill: <code className="rounded bg-muted px-1 py-0.5 text-xs" /> }}
                            />
                        }
                    >
                        <form className="space-y-4" onSubmit={submitSecondary}>
                            <div className="space-y-2">
                                <Label htmlFor="v2-title">{t('Title')}</Label>
                                <Input
                                    id="v2-title"
                                    value={secondaryForm.data.title}
                                    onChange={(event) => secondaryForm.setData('title', event.target.value)}
                                />
                                <InputError message={secondaryForm.errors.title} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="v2-body">{t('Body (min 10 characters)')}</Label>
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
                                {secondaryForm.processing ? t('Validating...') : t('Submit (Error Bag)')}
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
                        title={t('Manual Error Management')}
                        description={t('Use setError() and clearErrors() to manage errors programmatically.')}
                    >
                        <div className="flex flex-wrap gap-2">
                            <Button variant="outline" size="sm" onClick={() => primaryForm.setError('name', t('This name is already taken'))}>
                                setError('name', ...)
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                    primaryForm.setError({
                                        email: t('Email is blocked'),
                                        website: t('Domain not allowed'),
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
                                {t('clearErrors() (all)')}
                            </Button>
                        </div>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div>
                                <h4 className="mb-2 text-sm font-semibold">{t('Primary Form State')}</h4>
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
                                <h4 className="mb-2 text-sm font-semibold">{t('Secondary Form State')}</h4>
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
