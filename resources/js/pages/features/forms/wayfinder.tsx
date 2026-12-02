import { Form, Head, Link, router, useForm } from '@inertiajs/react';
import type { InertiaFormProps } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { InputError } from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { cn } from '@/lib/utils';
import {
    storeAccount,
    submitFormComponent,
    submitUseForm,
    toggleFavorite,
    wayfinder as wayfinderAction,
} from '@/wayfinder/App/Http/Controllers/Feature/FormController';
import contacts from '@/wayfinder/routes/contacts';
import type { Inertia } from '@/wayfinder/types';
import fr from './wayfinder.fr';

type NameFormData = {
    name: string;
    email: string;
    role: string;
};

// Ces mini-formulaires n'affichent que le nom, mais postent vers la requête des
// démonstrations complètes, qui exige aussi un e-mail et un rôle.
const HIDDEN_DEFAULTS = { email: 'wayfinder@example.com', role: 'developer' };

function InlineCode({ children }: { children?: ReactNode }) {
    return <code className="rounded bg-muted px-1 py-0.5 text-xs">{children}</code>;
}

const INLINE_CODE = { code: <InlineCode /> };

function SectionHeading({ title, code, children }: { title: string; code?: string; children: ReactNode }) {
    return (
        <div>
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            <p className="text-sm text-muted-foreground">{children}</p>
            {code && <CodeBlock className="mt-2" code={code} />}
        </div>
    );
}

function UseFormExample({
    rememberKey,
    inputId,
    submit,
}: {
    rememberKey: string;
    inputId: string;
    submit: (form: InertiaFormProps<NameFormData>) => void;
}) {
    const { t } = usePageTranslation(fr);
    const form = useForm<NameFormData>(rememberKey, { name: '', ...HIDDEN_DEFAULTS });

    return (
        <form
            className="mt-3 space-y-3"
            onSubmit={(event) => {
                event.preventDefault();
                submit(form);
            }}
        >
            <div className="space-y-1">
                <Label htmlFor={inputId}>{t('Name')}</Label>
                <Input
                    id={inputId}
                    value={form.data.name}
                    onChange={(event) => form.setData('name', event.target.value)}
                    placeholder={t('Name...')}
                />
                <InputError message={form.errors.name} />
            </div>
            <div className="flex items-center gap-2">
                <Button type="submit" size="sm" disabled={form.processing}>
                    {t('Submit')}
                </Button>
                {form.recentlySuccessful && <span className="text-sm text-green-600">{t('Saved!')}</span>}
            </div>
        </form>
    );
}

function FormComponentFields({
    inputId,
    error,
    processing,
    recentlySuccessful,
}: {
    inputId: string;
    error?: string;
    processing: boolean;
    recentlySuccessful: boolean;
}) {
    const { t } = usePageTranslation(fr);

    return (
        <>
            <div className="space-y-1">
                <Label htmlFor={inputId}>{t('Name')}</Label>
                <Input id={inputId} name="name" placeholder={t('Name...')} />
                <input type="hidden" name="email" value={HIDDEN_DEFAULTS.email} />
                <input type="hidden" name="role" value={HIDDEN_DEFAULTS.role} />
                <InputError message={error} />
            </div>
            <div className="flex items-center gap-2">
                <Button type="submit" size="sm" disabled={processing}>
                    {t('Submit')}
                </Button>
                {recentlySuccessful && <span className="text-sm text-green-600">{t('Saved!')}</span>}
            </div>
        </>
    );
}

export default function Wayfinder({ sampleContact }: Inertia.Pages.Features.Forms.Wayfinder) {
    const { t } = usePageTranslation(fr);

    const precogForm = useForm({
        username: '',
        email: '',
        password: '',
        password_confirmation: '',
    }).withPrecognition(storeAccount());

    return (
        <>
            <Head title={t('Wayfinder')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Wayfinder"
                    docs="the-basics/routing#generating-urls"
                    controller="app/Http/Controllers/Feature/FormController.php"
                >
                    {t(
                        "Wayfinder generates type-safe TypeScript functions from your Laravel routes. Each section compares hardcoded URLs with Wayfinder equivalents across Inertia's APIs.",
                    )}
                </FeatureHeader>

                <div className="space-y-10">
                    {/* Seule section où les URL restent écrites en dur : elle sert de point de comparaison aux suivantes. */}
                    <div className="space-y-4">
                        <SectionHeading title={t('Hardcoded URLs')}>
                            {t('The traditional approach. Works, but fragile when routes change.')}
                        </SectionHeading>

                        <div className="grid gap-6 lg:grid-cols-3">
                            <FeatureCard title="useForm">
                                <CodeBlock code="form.submit('post', '/features/forms/use-form')" />

                                <UseFormExample
                                    rememberKey="wayfinder-hardcoded"
                                    inputId="hc-name"
                                    submit={(form) =>
                                        form.submit('post', '/features/forms/use-form', {
                                            preserveScroll: true,
                                            onSuccess: () => form.setDefaults(),
                                        })
                                    }
                                />
                            </FeatureCard>

                            <FeatureCard title="<Form>">
                                <CodeBlock code={`<Form action="/features/forms/form-component" method="post">`} />

                                <Form
                                    action="/features/forms/form-component"
                                    method="post"
                                    options={{ preserveScroll: true }}
                                    setDefaultsOnSuccess
                                    className="mt-3 space-y-3"
                                >
                                    {({ errors, processing, recentlySuccessful }) => (
                                        <FormComponentFields
                                            inputId="hc-fc-name"
                                            error={errors.name}
                                            processing={processing}
                                            recentlySuccessful={recentlySuccessful}
                                        />
                                    )}
                                </Form>
                            </FeatureCard>

                            <FeatureCard title="router / <Link>">
                                <CodeBlock
                                    code={`
                                        router.visit('/features/forms/wayfinder')
                                        router.post('/features/forms/optimistic-toggle/1', data)

                                        <Link href="/contacts">
                                    `}
                                />

                                <div className="mt-3 flex flex-wrap gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.visit('/features/forms/wayfinder', { preserveScroll: true })}
                                    >
                                        router.visit()
                                    </Button>
                                    <Button variant="outline" size="sm" nativeButton={false} render={<Link href="/contacts" />}>
                                        {t('Contacts')}
                                    </Button>
                                </div>
                            </FeatureCard>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <SectionHeading
                            title={t('Controller Actions')}
                            code={`
                                import { submitUseForm, toggleFavorite } from '@/wayfinder/.../FormController'

                                submitUseForm()        // {"url":"/features/forms/use-form","method":"post"}
                                submitUseForm.url()    // "/features/forms/use-form"
                                toggleFavorite(1)      // {"url":"/features/forms/optimistic-toggle/1","method":"post"}
                                toggleFavorite.url(1)  // "/features/forms/optimistic-toggle/1"
                            `}
                        >
                            {t('Import by controller method. Keeps frontend in sync with your PHP controllers.')}
                        </SectionHeading>

                        <div className="grid gap-6 lg:grid-cols-3">
                            <FeatureCard
                                title="useForm"
                                description={t('Pass the action directly to submit(). Method and URL are extracted automatically.')}
                            >
                                <CodeBlock code="form.submit(submitUseForm())" />

                                <UseFormExample
                                    rememberKey="wayfinder-action"
                                    inputId="ac-name"
                                    submit={(form) =>
                                        form.submit(submitUseForm(), {
                                            preserveScroll: true,
                                            onSuccess: () => form.setDefaults(),
                                        })
                                    }
                                />
                            </FeatureCard>

                            <FeatureCard title="<Form>" description={t('The action prop accepts the { url, method } object directly.')}>
                                <CodeBlock code="<Form action={submitFormComponent()}>" />

                                <Form
                                    action={submitFormComponent()}
                                    options={{ preserveScroll: true }}
                                    setDefaultsOnSuccess
                                    className="mt-3 space-y-3"
                                >
                                    {({ errors, processing, recentlySuccessful }) => (
                                        <FormComponentFields
                                            inputId="ac-fc-name"
                                            error={errors.name}
                                            processing={processing}
                                            recentlySuccessful={recentlySuccessful}
                                        />
                                    )}
                                </Form>
                            </FeatureCard>

                            <FeatureCard title="router / <Link>" description={t('router and Link both accept { url, method } objects.')}>
                                <CodeBlock
                                    code={`
                                        // Extracts method + URL from action
                                        router.visit(wayfinderAction())
                                        router.visit(toggleFavorite(contact))

                                        // Or use .url for string-only APIs
                                        router.post(toggleFavorite.url(contact))

                                        // Link also accepts object or string
                                        <Link href={contacts.edit(id)}>
                                        <Link href={contacts.index.url()}>
                                    `}
                                />

                                <div className="mt-3 flex flex-wrap gap-2">
                                    <Button variant="outline" size="sm" onClick={() => router.visit(wayfinderAction(), { preserveScroll: true })}>
                                        router.visit()
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.visit(toggleFavorite(sampleContact), { preserveScroll: true })}
                                    >
                                        {t('Toggle favorite')}
                                    </Button>
                                    <Button variant="outline" size="sm" nativeButton={false} render={<Link href={contacts.edit(sampleContact.id)} />}>
                                        {sampleContact.first_name}
                                    </Button>
                                </div>
                            </FeatureCard>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <SectionHeading
                            title={t('Named Routes')}
                            code={`
                                import contacts from '@/wayfinder/routes/contacts'

                                contacts.index()     // {"url":"/contacts","method":"get"}
                                contacts.edit(1)     // {"url":"/contacts/1/edit","method":"get"}
                                contacts.edit.url(1) // "/contacts/1/edit"
                            `}
                        >
                            {t('Import by route name. Mirrors your Laravel route names exactly.')}
                        </SectionHeading>

                        <div className="grid gap-6 lg:grid-cols-3">
                            <FeatureCard title="useForm" description={t('Named route actions work exactly the same as controller actions.')}>
                                <CodeBlock code="form.submit(submitUseForm())" />

                                <UseFormExample
                                    rememberKey="wayfinder-named"
                                    inputId="nr-name"
                                    submit={(form) =>
                                        form.submit(submitUseForm(), {
                                            preserveScroll: true,
                                            onSuccess: () => form.setDefaults(),
                                        })
                                    }
                                />
                            </FeatureCard>

                            <FeatureCard title="<Form>" description={t('Pass the named route action directly to action.')}>
                                <CodeBlock code="<Form action={submitFormComponent()}>" />

                                <Form
                                    action={submitFormComponent()}
                                    options={{ preserveScroll: true }}
                                    setDefaultsOnSuccess
                                    className="mt-3 space-y-3"
                                >
                                    {({ errors, processing, recentlySuccessful }) => (
                                        <FormComponentFields
                                            inputId="nr-fc-name"
                                            error={errors.name}
                                            processing={processing}
                                            recentlySuccessful={recentlySuccessful}
                                        />
                                    )}
                                </Form>
                            </FeatureCard>

                            <FeatureCard title="router / <Link>" description={t('Use named routes for navigation and programmatic visits.')}>
                                <CodeBlock
                                    code={`
                                        router.visit(contacts.index())
                                        router.visit(contacts.destroy(id))
                                        router.prefetch(contacts.edit(id))

                                        <Link href={contacts.create()}>
                                    `}
                                />

                                <div className="mt-3 flex flex-wrap gap-2">
                                    <Button variant="outline" size="sm" nativeButton={false} render={<Link href={contacts.index()} />}>
                                        {t('All contacts')}
                                    </Button>
                                    <Button variant="outline" size="sm" nativeButton={false} render={<Link href={contacts.create()} />}>
                                        {t('Create contact')}
                                    </Button>
                                    <Button variant="outline" size="sm" nativeButton={false} render={<Link href={contacts.edit(sampleContact.id)} />}>
                                        {t('Edit {{name}}', { name: sampleContact.first_name })}
                                    </Button>
                                </div>
                            </FeatureCard>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <SectionHeading
                            title={t('Conventional Forms')}
                            code={`
                                import { submitFormComponent, toggleFavorite } from '@/wayfinder/.../FormController'

                                submitFormComponent.form()  // {"action":"/features/forms/form-component","method":"post"}
                                toggleFavorite.form(1)      // {"action":"/features/forms/optimistic-toggle/1","method":"post"}
                            `}
                        >
                            <Rich
                                text="The <code>.form()</code> method returns <code>{ action, method }</code> to spread onto the <code>&lt;Form&gt;</code> component."
                                components={INLINE_CODE}
                            />
                        </SectionHeading>

                        <div className="grid gap-6 lg:grid-cols-2">
                            <FeatureCard title={t('Spread with .form()')}>
                                <CodeBlock code="<Form {...submitFormComponent.form()}>" />

                                <Form
                                    {...submitFormComponent.form()}
                                    options={{ preserveScroll: true }}
                                    setDefaultsOnSuccess
                                    className="mt-3 space-y-3"
                                >
                                    {({ errors, processing, recentlySuccessful }) => (
                                        <FormComponentFields
                                            inputId="cf-name"
                                            error={errors.name}
                                            processing={processing}
                                            recentlySuccessful={recentlySuccessful}
                                        />
                                    )}
                                </Form>
                            </FeatureCard>

                            <FeatureCard title={t('With route parameters')}>
                                <CodeBlock
                                    code={`
                                        // Positional
                                        toggleFavorite.form(1)
                                        // {"action":"/features/forms/optimistic-toggle/1","method":"post"}

                                        // Named
                                        toggleFavorite.form({ contact: 1 })
                                        // {"action":"/features/forms/optimistic-toggle/1","method":"post"}

                                        // Model object
                                        toggleFavorite.form({ id: 1 })
                                        // {"action":"/features/forms/optimistic-toggle/1","method":"post"}
                                    `}
                                />
                            </FeatureCard>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <SectionHeading title={t('Query Parameters')}>{t('Append or merge query params on any Wayfinder route.')}</SectionHeading>

                        <div className="grid gap-6 lg:grid-cols-2">
                            <FeatureCard title="query" description={t('Sets query parameters on the generated URL.')}>
                                <CodeBlock
                                    code={`
                                        contacts.index({ query: { search: 'Jane', page: 2 } })
                                        // {"url":"/contacts?search=Jane&page=2","method":"get"}

                                        toggleFavorite(1, { query: { notify: true } })
                                        // {"url":"/features/forms/optimistic-toggle/1?notify=1","method":"post"}
                                    `}
                                />

                                <div className="mt-3 flex flex-wrap gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        nativeButton={false}
                                        render={<Link href={contacts.index({ query: { search: 'Jane' } })} />}
                                    >
                                        {t('Search "Jane"')}
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        nativeButton={false}
                                        render={<Link href={contacts.index({ query: { trashed: 'with' } })} />}
                                    >
                                        {t('With trashed')}
                                    </Button>
                                </div>
                            </FeatureCard>

                            <FeatureCard title="mergeQuery" description={t('Merges with current URL params. Pass null to remove a param.')}>
                                <CodeBlock
                                    code={`
                                        // Adds page=2 to current URL params
                                        contacts.index({ mergeQuery: { page: 2 } })
                                        // {"url":"/contacts?page=2","method":"get"}

                                        // Removes sort from current URL params
                                        contacts.index({ mergeQuery: { sort: null } })
                                        // {"url":"/contacts","method":"get"}
                                    `}
                                />

                                <div className="mt-3 flex flex-wrap gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            router.visit(contacts.index({ mergeQuery: { page: 2 } }), {
                                                preserveState: true,
                                                preserveScroll: true,
                                            })
                                        }
                                    >
                                        {t('Merge page=2')}
                                    </Button>
                                </div>
                            </FeatureCard>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <SectionHeading title="Precognition">
                            <Rich
                                text="Real-time server-side validation. Pass the Wayfinder URL to <code>useForm</code> or the <code>&lt;Form&gt;</code> component. The route must use the <code>precognitive</code> middleware."
                                components={INLINE_CODE}
                            />
                        </SectionHeading>

                        <div className="grid gap-6 lg:grid-cols-2">
                            <FeatureCard
                                title="useForm + Precognition"
                                description={
                                    <Rich
                                        text="Chain <code>.withPrecognition()</code> on <code>useForm</code> and pass a Wayfinder route directly."
                                        components={INLINE_CODE}
                                    />
                                }
                            >
                                <CodeBlock
                                    code={`
                                        const form = useForm({
                                            username: '', email: '', ...
                                        }).withPrecognition(storeAccount())

                                        // Validate when the field loses focus
                                        onBlur={() => form.validate('username')}

                                        // Check field status
                                        form.valid('username')
                                        form.invalid('username')
                                    `}
                                />

                                <form
                                    className="mt-3 space-y-3"
                                    onSubmit={(event) => {
                                        event.preventDefault();
                                        precogForm.submit();
                                    }}
                                >
                                    <div className="space-y-1">
                                        <Label htmlFor="pc-username">{t('Username')}</Label>
                                        <Input
                                            id="pc-username"
                                            value={precogForm.data.username}
                                            onChange={(event) => precogForm.setData('username', event.target.value)}
                                            onBlur={() => precogForm.validate('username')}
                                            className={cn(
                                                precogForm.valid('username') && 'border-green-500',
                                                precogForm.invalid('username') && 'border-red-500',
                                            )}
                                            placeholder={t('3-20 chars, letters/numbers/dashes')}
                                        />
                                        {precogForm.invalid('username') && <p className="text-sm text-red-600">{precogForm.errors.username}</p>}
                                        {!precogForm.invalid('username') && precogForm.valid('username') && (
                                            <p className="text-sm text-green-600">{t('Available!')}</p>
                                        )}
                                    </div>
                                    <div className="space-y-1">
                                        <Label htmlFor="pc-email">{t('Email')}</Label>
                                        <Input
                                            id="pc-email"
                                            type="text"
                                            value={precogForm.data.email}
                                            onChange={(event) => precogForm.setData('email', event.target.value)}
                                            onBlur={() => precogForm.validate('email')}
                                            className={cn(
                                                precogForm.valid('email') && 'border-green-500',
                                                precogForm.invalid('email') && 'border-red-500',
                                            )}
                                            placeholder="user@example.com"
                                        />
                                        {precogForm.invalid('email') && <p className="text-sm text-red-600">{precogForm.errors.email}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <Label htmlFor="pc-password">{t('Password')}</Label>
                                        <Input
                                            id="pc-password"
                                            type="password"
                                            value={precogForm.data.password}
                                            onChange={(event) => precogForm.setData('password', event.target.value)}
                                            onBlur={() => precogForm.validate('password')}
                                            placeholder={t('Min 8 characters')}
                                        />
                                        {precogForm.invalid('password') && <p className="text-sm text-red-600">{precogForm.errors.password}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <Label htmlFor="pc-confirm">{t('Confirm Password')}</Label>
                                        <Input
                                            id="pc-confirm"
                                            type="password"
                                            value={precogForm.data.password_confirmation}
                                            onChange={(event) => precogForm.setData('password_confirmation', event.target.value)}
                                            onBlur={() => precogForm.validate('password_confirmation')}
                                        />
                                        {precogForm.invalid('password_confirmation') && (
                                            <p className="text-sm text-red-600">{precogForm.errors.password_confirmation}</p>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            type="submit"
                                            size="sm"
                                            disabled={precogForm.processing || precogForm.validating || precogForm.hasErrors}
                                        >
                                            {precogForm.processing
                                                ? t('Creating...')
                                                : precogForm.validating
                                                  ? t('Validating...')
                                                  : t('Create Account')}
                                        </Button>
                                    </div>
                                </form>
                            </FeatureCard>

                            <FeatureCard
                                title="<Form> + Precognition"
                                description={
                                    <Rich
                                        text="The <code>&lt;Form&gt;</code> component has built-in precognition support. Use <code>.form()</code> or pass the action object, then add <code>validationTimeout</code> to enable it."
                                        components={INLINE_CODE}
                                    />
                                }
                            >
                                <CodeBlock
                                    code={`
                                        <Form {...storeAccount.form()} validationTimeout={500}>
                                            {({ validate, valid, invalid }) => (
                                                ...
                                            )}
                                        </Form>
                                    `}
                                />

                                <Form {...storeAccount.form()} validationTimeout={500} className="mt-3 space-y-3">
                                    {({ errors, processing, validating, validate, valid, invalid, hasErrors }) => (
                                        <>
                                            <div className="space-y-1">
                                                <Label htmlFor="pcf-username">{t('Username')}</Label>
                                                <Input
                                                    id="pcf-username"
                                                    name="username"
                                                    onBlur={() => validate('username')}
                                                    className={cn(valid('username') && 'border-green-500', invalid('username') && 'border-red-500')}
                                                    placeholder={t('3-20 chars, letters/numbers/dashes')}
                                                />
                                                {invalid('username') && <p className="text-sm text-red-600">{errors.username}</p>}
                                                {!invalid('username') && valid('username') && (
                                                    <p className="text-sm text-green-600">{t('Available!')}</p>
                                                )}
                                            </div>
                                            <div className="space-y-1">
                                                <Label htmlFor="pcf-email">{t('Email')}</Label>
                                                <Input
                                                    id="pcf-email"
                                                    name="email"
                                                    type="text"
                                                    onBlur={() => validate('email')}
                                                    className={cn(valid('email') && 'border-green-500', invalid('email') && 'border-red-500')}
                                                    placeholder="user@example.com"
                                                />
                                                {invalid('email') && <p className="text-sm text-red-600">{errors.email}</p>}
                                            </div>
                                            <div className="space-y-1">
                                                <Label htmlFor="pcf-password">{t('Password')}</Label>
                                                <Input
                                                    id="pcf-password"
                                                    name="password"
                                                    type="password"
                                                    onBlur={() => validate('password')}
                                                    placeholder={t('Min 8 characters')}
                                                />
                                                {invalid('password') && <p className="text-sm text-red-600">{errors.password}</p>}
                                            </div>
                                            <div className="space-y-1">
                                                <Label htmlFor="pcf-confirm">{t('Confirm Password')}</Label>
                                                <Input
                                                    id="pcf-confirm"
                                                    name="password_confirmation"
                                                    type="password"
                                                    onBlur={() => validate('password_confirmation')}
                                                />
                                                {invalid('password_confirmation') && (
                                                    <p className="text-sm text-red-600">{errors.password_confirmation}</p>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Button type="submit" size="sm" disabled={processing || validating || hasErrors}>
                                                    {processing ? t('Creating...') : validating ? t('Validating...') : t('Create Account')}
                                                </Button>
                                            </div>
                                        </>
                                    )}
                                </Form>
                            </FeatureCard>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Wayfinder.layout = () => ({
    breadcrumbs: [{ title: 'Forms' }, { title: 'Wayfinder' }],
});
