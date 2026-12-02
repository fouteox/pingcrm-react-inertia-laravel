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
import { usePageTranslation } from '@/hooks/use-page-translation';
import { submitUseForm } from '@/wayfinder/App/Http/Controllers/Feature/FormController';
import fr from './use-form.fr';

export default function UseForm() {
    const { t } = usePageTranslation(fr);

    const form = useForm('use-form-demo', {
        name: '',
        email: '',
        bio: '',
        role: 'developer',
        subscribe: false,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        form.submit(submitUseForm(), {
            preserveScroll: true,
            onSuccess: () => form.setDefaults(),
        });
    }

    function submitWithTransform() {
        form.transform((data) => ({
            ...data,
            name: data.name.toUpperCase(),
        }));

        form.submit(submitUseForm(), {
            preserveScroll: true,
        });
    }

    return (
        <>
            <Head title={t('useForm')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="useForm" docs="the-basics/forms#form-helper" controller="app/Http/Controllers/Feature/FormController.php">
                    {t('Complete useForm API demonstration with all reactive state and methods.')}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title={t('Demo Form')} description={t('Fill out the form to see reactive state changes in real time.')}>
                        <form className="space-y-4" onSubmit={submit}>
                            <div className="space-y-2">
                                <Label htmlFor="name">{t('Name')}</Label>
                                <Input id="name" name="name" value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} />
                                <InputError message={form.errors.name} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">{t('Email')}</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="text"
                                    value={form.data.email}
                                    onChange={(event) => form.setData('email', event.target.value)}
                                />
                                <InputError message={form.errors.email} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="bio">{t('Bio')}</Label>
                                <textarea
                                    id="bio"
                                    name="bio"
                                    value={form.data.bio}
                                    onChange={(event) => form.setData('bio', event.target.value)}
                                    rows={3}
                                    className="flex w-full rounded-md border border-input/60 bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                                    placeholder={t('Tell us about yourself...')}
                                />
                                <InputError message={form.errors.bio} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="role">{t('Role')}</Label>
                                <select
                                    id="role"
                                    name="role"
                                    value={form.data.role}
                                    onChange={(event) => form.setData('role', event.target.value)}
                                    className="flex h-9 w-full rounded-md border border-input/60 bg-background px-3 py-1 text-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                                >
                                    <option value="developer">{t('Developer')}</option>
                                    <option value="designer">{t('Designer')}</option>
                                    <option value="manager">{t('Manager')}</option>
                                    <option value="other">{t('Other')}</option>
                                </select>
                                <InputError message={form.errors.role} />
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    id="subscribe"
                                    name="subscribe"
                                    type="checkbox"
                                    checked={form.data.subscribe}
                                    onChange={(event) => form.setData('subscribe', event.target.checked)}
                                    className="size-4 rounded border"
                                />
                                <Label htmlFor="subscribe">{t('Subscribe to newsletter')}</Label>
                            </div>

                            {form.progress && (
                                <div className="w-full rounded-full bg-secondary">
                                    <div className="h-2 rounded-full bg-primary transition-all" style={{ width: `${form.progress.percentage}%` }} />
                                </div>
                            )}

                            <div className="flex flex-wrap items-center gap-2 pt-2">
                                <Button type="submit" disabled={form.processing}>
                                    {form.processing ? t('Submitting...') : t('Submit')}
                                </Button>
                                <Button type="button" variant="secondary" onClick={submitWithTransform}>
                                    {t('Submit with Transform')}
                                </Button>
                            </div>
                        </form>
                    </FeatureCard>

                    <div className="space-y-6">
                        <FeatureCard
                            infoCard
                            title={t('Reactive State')}
                            description={t('These values update in real time as you interact with the form.')}
                        >
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">processing</span>
                                    <Badge variant={form.processing ? 'default' : 'secondary'}>{String(form.processing)}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">isDirty</span>
                                    <Badge variant={form.isDirty ? 'default' : 'secondary'}>{String(form.isDirty)}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">hasErrors</span>
                                    <Badge variant={form.hasErrors ? 'destructive' : 'secondary'}>{String(form.hasErrors)}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">wasSuccessful</span>
                                    <Badge variant={form.wasSuccessful ? 'default' : 'secondary'}>{String(form.wasSuccessful)}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">recentlySuccessful</span>
                                    <Badge variant={form.recentlySuccessful ? 'default' : 'secondary'}>{String(form.recentlySuccessful)}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">progress</span>
                                    <Badge variant="secondary">{form.progress?.percentage ?? 'null'}</Badge>
                                </div>
                            </div>
                        </FeatureCard>

                        <FeatureCard infoCard title={t('Form Data')} description={t('Current form values that will be submitted.')}>
                            <CodeBlock code={JSON.stringify(form.data, null, 2)} />
                        </FeatureCard>

                        {form.hasErrors && (
                            <FeatureCard infoCard title={t('Errors')}>
                                <CodeBlock code={JSON.stringify(form.errors, null, 2)} />
                            </FeatureCard>
                        )}

                        <FeatureCard infoCard title={t('Actions')} description={t('Methods available on the useForm instance.')}>
                            <div className="flex flex-wrap gap-2">
                                <Button variant="outline" size="sm" onClick={() => form.reset()}>
                                    reset()
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => form.clearErrors()}>
                                    clearErrors()
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => form.cancel()}>
                                    cancel()
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => form.setDefaults()}>
                                    setDefaults()
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => form.setError('name', t('This is a manual error'))}>
                                    setError('name', ...)
                                </Button>
                            </div>
                        </FeatureCard>
                    </div>
                </div>
            </div>
        </>
    );
}

UseForm.layout = () => ({
    breadcrumbs: [{ title: 'Forms' }, { title: 'useForm' }],
});
