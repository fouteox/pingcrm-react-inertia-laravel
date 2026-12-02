import { Form, Head, useFormContext } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { InputError } from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { submitFormComponent } from '@/wayfinder/App/Http/Controllers/Feature/FormController';
import fr from './form-component.fr';

type DemoFormData = {
    name: string;
    email: string;
    bio: string;
    role: string;
    subscribe?: string;
};

type DemoFormRef = NonNullable<ReturnType<typeof useFormContext<DemoFormData>>>;

type FormStateSnapshot = {
    processing: boolean;
    isDirty: boolean;
    hasErrors: boolean;
    wasSuccessful: boolean;
    recentlySuccessful: boolean;
    progress: number | null;
};

const IDLE_FORM_STATE: FormStateSnapshot = {
    processing: false,
    isDirty: false,
    hasErrors: false,
    wasSuccessful: false,
    recentlySuccessful: false,
    progress: null,
};

/**
 * L'état d'un <Form> ne se lit de façon réactive que sous lui : sa ref n'en
 * donne qu'un instantané. Ce relais le remonte à la page, qui l'affiche dans
 * une carte voisine du formulaire.
 */
function FormStateRelay({ onChange }: { onChange: (state: FormStateSnapshot) => void }) {
    const form = useFormContext();
    const processing = form?.processing ?? false;
    const isDirty = form?.isDirty ?? false;
    const hasErrors = form?.hasErrors ?? false;
    const wasSuccessful = form?.wasSuccessful ?? false;
    const recentlySuccessful = form?.recentlySuccessful ?? false;
    const progress = form?.progress?.percentage ?? null;

    useEffect(() => {
        onChange({ processing, isDirty, hasErrors, wasSuccessful, recentlySuccessful, progress });
    }, [onChange, processing, isDirty, hasErrors, wasSuccessful, recentlySuccessful, progress]);

    return null;
}

export default function FormComponent() {
    const { t } = usePageTranslation(fr);

    const formRef = useRef<DemoFormRef>(null);
    const [formState, setFormState] = useState(IDLE_FORM_STATE);

    const [resetOnSuccess, setResetOnSuccess] = useState(false);
    const [setDefaultsOnSuccess, setSetDefaultsOnSuccess] = useState(true);

    return (
        <>
            <Head title={t('Form Component')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Form Component"
                    docs="the-basics/forms#form-component"
                    controller="app/Http/Controllers/Feature/FormController.php"
                >
                    {t('Declarative <Form> component with render props. No useForm hook needed.')}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title={t('Demo Form')} description={t('Uses the <Form> component with native HTML inputs and render props.')}>
                        <div className="mb-4 flex flex-wrap gap-4 rounded-md bg-muted p-3">
                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    checked={resetOnSuccess}
                                    onChange={(event) => setResetOnSuccess(event.target.checked)}
                                    className="size-4 rounded border"
                                />
                                resetOnSuccess
                            </label>
                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="checkbox"
                                    checked={setDefaultsOnSuccess}
                                    onChange={(event) => setSetDefaultsOnSuccess(event.target.checked)}
                                    className="size-4 rounded border"
                                />
                                setDefaultsOnSuccess
                            </label>
                        </div>

                        <Form<DemoFormData>
                            ref={formRef}
                            action={submitFormComponent()}
                            resetOnSuccess={resetOnSuccess}
                            setDefaultsOnSuccess={setDefaultsOnSuccess}
                            className="space-y-4"
                        >
                            {({ errors, processing, isDirty, recentlySuccessful, progress, submit, reset, clearErrors, setError }) => (
                                <>
                                    <FormStateRelay onChange={setFormState} />

                                    <div className="space-y-2">
                                        <Label htmlFor="fc-name">{t('Name')}</Label>
                                        <Input id="fc-name" name="name" />
                                        <InputError message={errors.name} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="fc-email">{t('Email')}</Label>
                                        <Input id="fc-email" type="text" name="email" />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="fc-bio">{t('Bio')}</Label>
                                        <textarea
                                            id="fc-bio"
                                            name="bio"
                                            rows={3}
                                            className="flex w-full rounded-md border border-input/60 bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                                            placeholder={t('Tell us about yourself...')}
                                        />
                                        <InputError message={errors.bio} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="fc-role">{t('Role')}</Label>
                                        <select
                                            id="fc-role"
                                            name="role"
                                            className="flex h-9 w-full rounded-md border border-input/60 bg-background px-3 py-1 text-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                                        >
                                            <option value="developer">{t('Developer')}</option>
                                            <option value="designer">{t('Designer')}</option>
                                            <option value="manager">{t('Manager')}</option>
                                            <option value="other">{t('Other')}</option>
                                        </select>
                                        <InputError message={errors.role} />
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <input id="fc-subscribe" type="checkbox" name="subscribe" value="1" className="size-4 rounded border" />
                                        <Label htmlFor="fc-subscribe">{t('Subscribe to newsletter')}</Label>
                                    </div>

                                    {progress && (
                                        <div className="w-full rounded-full bg-secondary">
                                            <div
                                                className="h-2 rounded-full bg-primary transition-all"
                                                style={{ width: `${progress.percentage}%` }}
                                            />
                                        </div>
                                    )}

                                    <div className="flex items-center gap-2 pt-2">
                                        <Button type="submit" disabled={processing}>
                                            {processing ? t('Submitting...') : t('Submit')}
                                        </Button>
                                        {isDirty && <span className="text-sm text-muted-foreground">{t('Unsaved changes')}</span>}
                                        {recentlySuccessful && <span className="text-sm text-green-600">{t('Saved!')}</span>}
                                    </div>

                                    <div className="space-y-3 rounded-md border border-black/10 p-4 dark:border-white/10">
                                        <h3 className="text-sm font-semibold">{t('Render Prop Methods')}</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {/* submit() reçoit un éventuel bouton déclencheur : ne pas lui passer l'événement du clic. */}
                                            <Button variant="outline" size="sm" onClick={() => submit()}>
                                                submit()
                                            </Button>
                                            <Button variant="outline" size="sm" onClick={() => reset()}>
                                                reset()
                                            </Button>
                                            <Button variant="outline" size="sm" onClick={() => clearErrors()}>
                                                clearErrors()
                                            </Button>
                                            <Button variant="outline" size="sm" onClick={() => setError('name', t('Manual error via setError()'))}>
                                                setError()
                                            </Button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </Form>
                    </FeatureCard>

                    <div className="flex flex-col gap-6">
                        <FeatureCard
                            infoCard
                            title={t('Render Props (Reactive State)')}
                            description={t('Live state from the Form component, read via useFormContext().')}
                        >
                            <div className="grid grid-cols-2 gap-2 text-sm">
                                <div className="flex items-center justify-between">
                                    <span>processing</span>
                                    <Badge variant={formState.processing ? 'default' : 'secondary'} className="text-xs">
                                        {String(formState.processing)}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span>isDirty</span>
                                    <Badge variant={formState.isDirty ? 'default' : 'secondary'} className="text-xs">
                                        {String(formState.isDirty)}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span>hasErrors</span>
                                    <Badge variant={formState.hasErrors ? 'destructive' : 'secondary'} className="text-xs">
                                        {String(formState.hasErrors)}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span>wasSuccessful</span>
                                    <Badge variant={formState.wasSuccessful ? 'default' : 'secondary'} className="text-xs">
                                        {String(formState.wasSuccessful)}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span>recentlySuccessful</span>
                                    <Badge variant={formState.recentlySuccessful ? 'default' : 'secondary'} className="text-xs">
                                        {String(formState.recentlySuccessful)}
                                    </Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span>progress</span>
                                    <Badge variant="secondary" className="text-xs">
                                        {formState.progress === null ? 'null' : `${formState.progress}%`}
                                    </Badge>
                                </div>
                            </div>
                        </FeatureCard>

                        <FeatureCard infoCard title={t('Ref Methods')} description={t('Control the form from outside using a ref.')}>
                            <div className="space-y-4">
                                <CodeBlock
                                    code={`
                                        import { Form } from '@inertiajs/react'
                                        import { useRef } from 'react'

                                        const formRef = useRef(null)

                                        // Use in JSX: <Form ref={formRef} ...>
                                        // Then call methods from anywhere:
                                        formRef.current?.submit()
                                        formRef.current?.reset()
                                        formRef.current?.clearErrors()
                                    `}
                                />

                                <p className="text-sm text-muted-foreground">
                                    <Rich
                                        text={
                                            'These buttons call methods via <pill>formRef.current?.method()</pill> from outside the &lt;Form&gt; render prop scope.'
                                        }
                                        components={{ pill: <code className="rounded bg-muted px-1 py-0.5 text-xs" /> }}
                                    />
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <Button variant="outline" size="sm" onClick={() => formRef.current?.submit()}>
                                        ref.submit()
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => formRef.current?.reset()}>
                                        ref.reset()
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => formRef.current?.clearErrors()}>
                                        ref.clearErrors()
                                    </Button>
                                </div>
                            </div>
                        </FeatureCard>
                    </div>
                </div>
            </div>
        </>
    );
}

FormComponent.layout = () => ({
    breadcrumbs: [{ title: 'Forms' }, { title: 'Form Component' }],
});
