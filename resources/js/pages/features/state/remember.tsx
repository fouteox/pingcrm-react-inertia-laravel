import { Head, Link, useRemember } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import contacts from '@/wayfinder/routes/contacts';

const NAVIGATE_AWAY_CLASS_NAME =
    'inline-flex items-center rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90';

export default function Remember() {
    const { t } = useTranslation();

    const [form, setForm] = useRemember({ name: '', email: '', notes: '' }, 'remember-demo');
    const [counter, setCounter] = useRemember({ count: 0 }, 'remember-counter');

    return (
        <>
            <Head title={t('Remember')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Remember" docs="data-props/remembering-state" controller="app/Http/Controllers/Feature/StateController.php">
                    State persistence across browser history navigation with <code className="text-xs">useRemember()</code>.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Remembered Form State"
                        description="Fill in fields, navigate away, then press the browser back button. The form state is restored."
                    >
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    value={form.name}
                                    onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="text"
                                    value={form.email}
                                    onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="notes">Notes</Label>
                                <textarea
                                    id="notes"
                                    value={form.notes}
                                    onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
                                    rows={3}
                                    className="flex w-full rounded-md border border-input/60 bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                                    placeholder="Some notes..."
                                />
                            </div>

                            <div className="flex gap-2 pt-2">
                                <Link href={contacts.index()} className={NAVIGATE_AWAY_CLASS_NAME}>
                                    Navigate Away
                                </Link>
                                <Button variant="outline" size="sm" onClick={() => setForm({ name: '', email: '', notes: '' })}>
                                    Clear Fields
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Fill fields, click "Navigate Away", then press browser Back. Fields will be restored.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        title="Remembered Counter"
                        description={
                            <>
                                A separate <code className="text-xs">useRemember()</code> instance with its own key.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <Button variant="outline" size="sm" onClick={() => setCounter((current) => ({ count: current.count - 1 }))}>
                                    -
                                </Button>
                                <Badge variant="secondary" className="px-4 py-1 text-lg">
                                    {counter.count}
                                </Badge>
                                <Button variant="outline" size="sm" onClick={() => setCounter((current) => ({ count: current.count + 1 }))}>
                                    +
                                </Button>
                            </div>
                            <Link href={contacts.index()} className={NAVIGATE_AWAY_CLASS_NAME}>
                                Navigate Away
                            </Link>
                            <p className="text-xs text-muted-foreground">
                                Increment the counter, click "Navigate Away", then press browser Back. The counter value is restored.
                            </p>

                            <div className="rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                                <p>
                                    <strong>Manual API:</strong>
                                </p>
                                <p className="mt-1">
                                    <code>router.remember(data, 'key')</code>. Save state
                                </p>
                                <p>
                                    <code>router.restore('key')</code>. Restore state
                                </p>
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

Remember.layout = () => ({
    breadcrumbs: [{ title: 'State Management' }, { title: 'Remember' }],
});
