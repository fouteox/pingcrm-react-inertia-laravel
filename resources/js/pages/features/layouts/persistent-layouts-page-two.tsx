import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { FeatureCard } from '@/components/feature-card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import AppLayout from '@/layouts/app-layout';
import PersistentDemoLayout from '@/layouts/persistent-demo-layout';
import fr from './persistent-layouts-page-two.fr';

const TERM = <span className="font-medium text-foreground" />;

export default function PersistentLayoutsPageTwo() {
    const { t } = usePageTranslation(fr);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    return (
        <>
            <Head title={t('Persistent Layouts - Page 2')} />

            <div className="grid gap-6 lg:grid-cols-2">
                <FeatureCard
                    title={t('Page 2 State')}
                    description={t('A different page component with its own state. This also resets on navigation.')}
                >
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">{t('Name')}</Label>
                            <Input id="name" value={name} onChange={(event) => setName(event.target.value)} placeholder={t('Type something...')} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">{t('Email')}</Label>
                            <Input id="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t('Type something...')} />
                        </div>

                        <p className="text-xs text-muted-foreground">
                            {t(
                                'Type in these fields, switch to Page 1, then come back. The inputs clear because this page component remounts. The layout state above stays intact.',
                            )}
                        </p>
                    </div>
                </FeatureCard>

                <FeatureCard
                    infoCard
                    title={t('What Persists')}
                    description={t('Everything in the layout component survives navigation between pages that share it.')}
                >
                    <div className="space-y-3">
                        <div className="space-y-2 text-xs text-muted-foreground">
                            <p>
                                <Rich text="<term>State and refs</term> keep their values (stopwatch, counter)." components={{ term: TERM }} />
                            </p>
                            <p>
                                <Rich text="<term>Intervals and timers</term> continue running without interruption." components={{ term: TERM }} />
                            </p>
                            <p>
                                <Rich text="<term>Event listeners</term> registered in the layout stay attached." components={{ term: TERM }} />
                            </p>
                            <p>
                                <Rich text="<term>Mount effects</term> only run once, not on every navigation." components={{ term: TERM }} />
                            </p>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {t('Click "Leave layout" to navigate away. When you return, the layout remounts and all state resets.')}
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
