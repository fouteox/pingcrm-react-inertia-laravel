import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import PersistentDemoLayout from '@/layouts/persistent-demo-layout';

export default function PersistentLayoutsPageTwo() {
    const { t } = useTranslation();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    return (
        <>
            <Head title={t('Persistent Layouts - Page 2')} />

            <div className="grid gap-6 lg:grid-cols-2">
                <FeatureCard title="Page 2 State" description="A different page component with its own state. This also resets on navigation.">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Type something..." />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Type something..." />
                        </div>

                        <p className="text-xs text-muted-foreground">
                            Type in these fields, switch to Page 1, then come back. The inputs clear because this page component remounts. The layout
                            state above stays intact.
                        </p>
                    </div>
                </FeatureCard>

                <FeatureCard
                    infoCard
                    title="What Persists"
                    description="Everything in the layout component survives navigation between pages that share it."
                >
                    <div className="space-y-3">
                        <div className="space-y-2 text-xs text-muted-foreground">
                            <p>
                                <span className="font-medium text-foreground">State and refs</span> keep their values (stopwatch, counter).
                            </p>
                            <p>
                                <span className="font-medium text-foreground">Intervals and timers</span> continue running without interruption.
                            </p>
                            <p>
                                <span className="font-medium text-foreground">Event listeners</span> registered in the layout stay attached.
                            </p>
                            <p>
                                <span className="font-medium text-foreground">Mount effects</span> only run once, not on every navigation.
                            </p>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Click "Leave layout" to navigate away. When you return, the layout remounts and all state resets.
                        </p>
                    </div>
                </FeatureCard>
            </div>
        </>
    );
}

// Pile identique à celle de la page 1, condition de la persistance du layout.
PersistentLayoutsPageTwo.layout = [
    [AppLayout, { breadcrumbs: [{ title: 'Layouts & Head' }, { title: 'Persistent Layouts' }] }],
    PersistentDemoLayout,
];
