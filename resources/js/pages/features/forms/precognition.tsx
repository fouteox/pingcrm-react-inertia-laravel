import { Form, Head, useForm } from '@inertiajs/react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useEffect, useEffectEvent, useState } from 'react';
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
import { cn } from '@/lib/utils';
import { storeAccount } from '@/wayfinder/App/Http/Controllers/Feature/FormController';
import fr from './precognition.fr';

const FIELDS = ['username', 'email', 'password', 'password_confirmation'] as const;

export default function Precognition() {
    const { t } = usePageTranslation(fr);

    const [activeTab, setActiveTab] = useState<'useForm' | 'formComponent'>('useForm');

    const form = useForm('post', storeAccount.url(), {
        username: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    // Régler le délai recrée le validateur et annule la validation en attente :
    // l'appel se fait une seule fois, au montage, et non à chaque rendu.
    const applyValidationTimeout = useEffectEvent(() => {
        form.setValidationTimeout(500);
    });

    useEffect(() => {
        applyValidationTimeout();
    }, []);

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        form.submit();
    }

    return (
        <>
            <Head title={t('Precognition')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Precognition" docs="the-basics/forms#precognition" controller="app/Http/Controllers/Feature/FormController.php">
                    {t('Real-time server-side validation on field change. No page submission needed.')}
                </FeatureHeader>

                <div className="flex gap-2">
                    <Button variant={activeTab === 'useForm' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('useForm')}>
                        {t('useForm + Precognition')}
                    </Button>
                    <Button variant={activeTab === 'formComponent' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('formComponent')}>
                        {t('Form Component + Precognition')}
                    </Button>
                </div>

                {activeTab === 'useForm' && (
                    <div className="grid gap-6 lg:grid-cols-2">
                        <FeatureCard
                            title={t('Create Account (useForm)')}
                            description={t('Type in each field and tab away. Validation runs against the server in real time via precognition.')}
                        >
                            <form className="space-y-4" onSubmit={submit}>
                                <div className="space-y-2">
                                    <Label htmlFor="p-username">{t('Username')}</Label>
                                    <div className="relative">
                                        <Input
                                            id="p-username"
                                            value={form.data.username}
                                            onChange={(event) => form.setData('username', event.target.value)}
                                            onBlur={() => form.validate('username')}
                                            className={cn(form.valid('username') && 'border-green-500', form.invalid('username') && 'border-red-500')}
                                        />
                                        <div className="absolute top-1/2 right-2 -translate-y-1/2">
                                            {form.valid('username') ? (
                                                <CheckCircle2 className="size-4 text-green-500" />
                                            ) : (
                                                form.invalid('username') && <XCircle className="size-4 text-red-500" />
                                            )}
                                        </div>
                                    </div>
                                    {form.invalid('username') ? (
                                        <p className="text-sm text-red-600">{form.errors.username}</p>
                                    ) : (
                                        form.valid('username') && <p className="text-sm text-green-600">{t('Username available!')}</p>
                                    )}
                                    <p className="text-xs text-muted-foreground">{t('3-20 characters, letters, numbers, dashes only.')}</p>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="p-email">{t('Email')}</Label>
                                    <div className="relative">
                                        <Input
                                            id="p-email"
                                            type="text"
                                            value={form.data.email}
                                            onChange={(event) => form.setData('email', event.target.value)}
                                            onBlur={() => form.validate('email')}
                                            className={cn(form.valid('email') && 'border-green-500', form.invalid('email') && 'border-red-500')}
                                        />
                                        <div className="absolute top-1/2 right-2 -translate-y-1/2">
                                            {form.valid('email') ? (
                                                <CheckCircle2 className="size-4 text-green-500" />
                                            ) : (
                                                form.invalid('email') && <XCircle className="size-4 text-red-500" />
                                            )}
                                        </div>
                                    </div>
                                    {form.invalid('email') && <p className="text-sm text-red-600">{form.errors.email}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="p-password">{t('Password')}</Label>
                                    <Input
                                        id="p-password"
                                        type="password"
                                        value={form.data.password}
                                        onChange={(event) => form.setData('password', event.target.value)}
                                        onBlur={() => form.validate('password')}
                                        className={cn(form.valid('password') && 'border-green-500', form.invalid('password') && 'border-red-500')}
                                    />
                                    {form.invalid('password') ? (
                                        <p className="text-sm text-red-600">{form.errors.password}</p>
                                    ) : (
                                        <p className="text-xs text-muted-foreground">{t('Minimum 8 characters.')}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="p-password-confirmation">{t('Confirm Password')}</Label>
                                    <Input
                                        id="p-password-confirmation"
                                        type="password"
                                        value={form.data.password_confirmation}
                                        onChange={(event) => form.setData('password_confirmation', event.target.value)}
                                        onBlur={() => form.validate('password_confirmation')}
                                        className={cn(
                                            form.valid('password_confirmation') && 'border-green-500',
                                            form.invalid('password_confirmation') && 'border-red-500',
                                        )}
                                    />
                                    {form.invalid('password_confirmation') && (
                                        <p className="text-sm text-red-600">{form.errors.password_confirmation}</p>
                                    )}
                                </div>

                                <div className="pt-2">
                                    <Button type="submit" disabled={form.processing || form.validating}>
                                        {form.processing ? t('Creating...') : form.validating ? t('Validating...') : t('Create Account')}
                                    </Button>
                                </div>
                            </form>
                        </FeatureCard>

                        <div className="space-y-6">
                            <FeatureCard
                                infoCard
                                title={t('Precognition State')}
                                description={t('Real-time state from the precognition validation system.')}
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">validating</span>
                                        <Badge variant={form.validating ? 'default' : 'secondary'}>{String(form.validating)}</Badge>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">hasErrors</span>
                                        <Badge variant={form.hasErrors ? 'destructive' : 'secondary'}>{String(form.hasErrors)}</Badge>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">processing</span>
                                        <Badge variant={form.processing ? 'default' : 'secondary'}>{String(form.processing)}</Badge>
                                    </div>
                                </div>
                            </FeatureCard>

                            <FeatureCard infoCard title={t('Field Status')} description={t('Per-field touched, valid, and invalid state.')}>
                                <div className="space-y-3">
                                    {FIELDS.map((field) => (
                                        <div key={field} className="flex items-center justify-between text-sm">
                                            <span className="font-medium">{field}</span>
                                            <div className="flex gap-1">
                                                {form.touched(field) && (
                                                    <Badge variant="outline" className="text-xs">
                                                        touched
                                                    </Badge>
                                                )}
                                                {form.valid(field) && (
                                                    <Badge variant="default" className="bg-green-600 text-xs">
                                                        valid
                                                    </Badge>
                                                )}
                                                {form.invalid(field) && (
                                                    <Badge variant="destructive" className="text-xs">
                                                        invalid
                                                    </Badge>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </FeatureCard>

                            <FeatureCard
                                infoCard
                                title={t('Actions')}
                                description={t(
                                    "validate() only triggers a precognitive request when the field's value differs from its default. Unchanged fields are skipped.",
                                )}
                            >
                                <div className="flex flex-wrap gap-2">
                                    <Button variant="outline" size="sm" onClick={() => form.touch('username')}>
                                        touch('username')
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => form.validate('username')}>
                                        validate('username')
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => form.clearErrors()}>
                                        clearErrors()
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => form.reset()}>
                                        reset()
                                    </Button>
                                </div>
                            </FeatureCard>
                        </div>
                    </div>
                )}

                {activeTab === 'formComponent' && (
                    <div className="grid gap-6 lg:grid-cols-2">
                        <FeatureCard
                            title={t('Create Account (Form Component)')}
                            description={
                                <Rich
                                    text={
                                        'The <code>&lt;Form&gt;</code> component has built-in precognition support via <code>validationTimeout</code> and render props like <code>validate</code>, <code>valid</code>, <code>invalid</code>.'
                                    }
                                />
                            }
                        >
                            <Form action={storeAccount()} validationTimeout={500} className="space-y-4">
                                {({ errors, processing, validating, validate, valid, invalid }) => (
                                    <>
                                        <div className="space-y-2">
                                            <Label htmlFor="fc-username">{t('Username')}</Label>
                                            <div className="relative">
                                                <Input
                                                    id="fc-username"
                                                    name="username"
                                                    onBlur={() => validate('username')}
                                                    className={cn(valid('username') && 'border-green-500', invalid('username') && 'border-red-500')}
                                                />
                                                <div className="absolute top-1/2 right-2 -translate-y-1/2">
                                                    {valid('username') ? (
                                                        <CheckCircle2 className="size-4 text-green-500" />
                                                    ) : (
                                                        invalid('username') && <XCircle className="size-4 text-red-500" />
                                                    )}
                                                </div>
                                            </div>
                                            <InputError message={errors.username} />
                                            {valid('username') && <p className="text-sm text-green-600">{t('Username available!')}</p>}
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="fc-email">{t('Email')}</Label>
                                            <div className="relative">
                                                <Input
                                                    id="fc-email"
                                                    type="text"
                                                    name="email"
                                                    onBlur={() => validate('email')}
                                                    className={cn(valid('email') && 'border-green-500', invalid('email') && 'border-red-500')}
                                                />
                                                <div className="absolute top-1/2 right-2 -translate-y-1/2">
                                                    {valid('email') ? (
                                                        <CheckCircle2 className="size-4 text-green-500" />
                                                    ) : (
                                                        invalid('email') && <XCircle className="size-4 text-red-500" />
                                                    )}
                                                </div>
                                            </div>
                                            <InputError message={errors.email} />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="fc-password">{t('Password')}</Label>
                                            <Input
                                                id="fc-password"
                                                type="password"
                                                name="password"
                                                onBlur={() => validate('password')}
                                                className={cn(valid('password') && 'border-green-500', invalid('password') && 'border-red-500')}
                                            />
                                            <InputError message={errors.password} />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="fc-password-confirm">{t('Confirm Password')}</Label>
                                            <Input
                                                id="fc-password-confirm"
                                                type="password"
                                                name="password_confirmation"
                                                onBlur={() => validate('password_confirmation')}
                                                className={cn(
                                                    valid('password_confirmation') && 'border-green-500',
                                                    invalid('password_confirmation') && 'border-red-500',
                                                )}
                                            />
                                            <InputError message={errors.password_confirmation} />
                                        </div>

                                        <div className="pt-2">
                                            <Button type="submit" disabled={processing || validating}>
                                                {processing ? t('Creating...') : validating ? t('Validating...') : t('Create Account')}
                                            </Button>
                                        </div>
                                    </>
                                )}
                            </Form>
                        </FeatureCard>

                        <div className="space-y-6">
                            <FeatureCard infoCard title={t('Form Component vs useForm')}>
                                <div className="space-y-3 text-sm text-muted-foreground">
                                    <CodeBlock
                                        title={t('Form Component')}
                                        code={`
                                            <Form
                                              action="/endpoint"
                                              method="post"
                                              validationTimeout={500}
                                            >
                                              {({ validate, valid, invalid, ... }) => ...}
                                            </Form>
                                        `}
                                    />
                                    <CodeBlock
                                        title={t('useForm')}
                                        code={`
                                            const form = useForm('post', '/endpoint', { ... })

                                            // On mount only: each call resets the pending validation.
                                            const applyTimeout = useEffectEvent(() => {
                                              form.setValidationTimeout(500)
                                            })
                                            useEffect(() => applyTimeout(), [])
                                            // form.validate(), form.valid(), etc.
                                        `}
                                    />
                                    <p>
                                        <Rich
                                            text={
                                                'Both approaches provide the same precognition features. The <pill>&lt;Form&gt;</pill> component uses native HTML inputs and exposes validation via render props, while <pill>useForm</pill> uses controlled inputs bound with <pill>setData</pill>.'
                                            }
                                            components={{ pill: <code className="rounded bg-muted px-1 py-0.5 text-xs" /> }}
                                        />
                                    </p>
                                </div>
                            </FeatureCard>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

Precognition.layout = () => ({
    breadcrumbs: [{ title: 'Forms' }, { title: 'Precognition' }],
});
