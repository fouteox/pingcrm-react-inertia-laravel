import { Form, Head, router, useForm } from '@inertiajs/react';
import { Heart } from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { toggleFavorite } from '@/wayfinder/App/Http/Controllers/Feature/FormController';

type ShowcaseContact = {
    id: number;
    first_name: string;
    last_name: string;
    email: string | null;
    is_favorite: boolean;
};

type OptimisticUpdatesPageProps = {
    contacts: ShowcaseContact[];
};

type Approach = 'router' | 'useForm' | 'formComponent';

type LogEntry = {
    id: number;
    text: string;
};

function withToggledFavorite(contacts: ShowcaseContact[], contactId: number): ShowcaseContact[] {
    return contacts.map((contact) => (contact.id === contactId ? { ...contact, is_favorite: !contact.is_favorite } : contact));
}

function ContactRow({ contact, children }: { contact: ShowcaseContact; children: ReactNode }) {
    return (
        <div className="flex items-center gap-3 rounded-xl bg-muted/30 p-3 transition-colors">
            <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                {contact.first_name[0]}
                {contact.last_name[0]}
            </div>
            <div className="min-w-0 flex-1">
                <span className="text-sm font-medium">
                    {contact.first_name} {contact.last_name}
                </span>
                {contact.email && <div className="truncate text-xs text-muted-foreground">{contact.email}</div>}
            </div>
            {children}
        </div>
    );
}

function FavoriteButton({ contact, type, onClick }: { contact: ShowcaseContact; type: 'button' | 'submit'; onClick?: () => void }) {
    return (
        <button
            type={type}
            aria-label={contact.is_favorite ? 'Remove from favorites' : 'Add to favorites'}
            aria-pressed={contact.is_favorite}
            className="rounded-md p-1.5 transition-colors hover:bg-accent"
            onClick={onClick}
        >
            <Heart className={cn('size-5 transition-colors', contact.is_favorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground')} />
        </button>
    );
}

export default function OptimisticUpdates({ contacts }: OptimisticUpdatesPageProps) {
    const { t } = useTranslation();
    const [simulateError, setSimulateError] = useState(false);
    const [activeTab, setActiveTab] = useState<Approach>('router');
    const [eventLog, setEventLog] = useState<LogEntry[]>([]);

    const favoriteForm = useForm({ simulate_error: false });

    function log(message: string) {
        const text = `${new Date().toLocaleTimeString()} - ${message}`;

        setEventLog((entries) => [{ id: (entries[0]?.id ?? 0) + 1, text }, ...entries].slice(0, 15));
    }

    function toggleFavoriteRouter(contact: ShowcaseContact) {
        log(`[router.optimistic] Toggling ${contact.first_name}...`);

        router
            .optimistic<OptimisticUpdatesPageProps>((currentProps) => ({
                contacts: withToggledFavorite(currentProps.contacts, contact.id),
            }))
            .post(
                toggleFavorite(contact.id),
                { simulate_error: simulateError },
                {
                    preserveScroll: true,
                    onSuccess: () => log('[router.optimistic] Server confirmed'),
                    onError: () => log('[router.optimistic] Error! Auto-rolled back'),
                },
            );
    }

    function toggleFavoriteUseForm(contact: ShowcaseContact) {
        log(`[useForm.optimistic] Toggling ${contact.first_name}...`);
        favoriteForm.setData('simulate_error', simulateError);

        favoriteForm
            .optimistic<OptimisticUpdatesPageProps>((currentProps) => ({
                contacts: withToggledFavorite(currentProps.contacts, contact.id),
            }))
            .post(toggleFavorite.url(contact.id), {
                preserveScroll: true,
                onSuccess: () => log('[useForm.optimistic] Server confirmed'),
                onError: () => log('[useForm.optimistic] Error! Auto-rolled back'),
            });
    }

    return (
        <>
            <Head title={t('Optimistic Updates')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Optimistic Updates"
                    docs="the-basics/optimistic-updates"
                    controller="app/Http/Controllers/Feature/FormController.php"
                >
                    Instant UI feedback with automatic rollback on error. Toggle a favorite and notice how the heart fills immediately while the
                    request is still in flight.
                </FeatureHeader>

                <div className="flex flex-wrap gap-2">
                    <Button variant={activeTab === 'router' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('router')}>
                        router.optimistic()
                    </Button>
                    <Button variant={activeTab === 'useForm' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('useForm')}>
                        useForm.optimistic()
                    </Button>
                    <Button variant={activeTab === 'formComponent' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('formComponent')}>
                        Form optimistic
                    </Button>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Contacts"
                        description={
                            <>
                                {activeTab === 'router' && (
                                    <>
                                        <code className="text-xs">router.optimistic()</code>. Declarative prop updates with automatic rollback.
                                    </>
                                )}
                                {activeTab === 'useForm' && (
                                    <>
                                        <code className="text-xs">useForm().optimistic()</code>. Chained on the form helper.
                                    </>
                                )}
                                {activeTab === 'formComponent' && (
                                    <>
                                        <code className="text-xs">&lt;Form optimistic&gt;</code>. Optimistic updates on the Form component.
                                    </>
                                )}
                            </>
                        }
                    >
                        <div className="mb-4 flex items-center gap-2 rounded-md bg-muted p-3">
                            <input
                                id="simulate-error"
                                type="checkbox"
                                checked={simulateError}
                                onChange={(event) => setSimulateError(event.target.checked)}
                                className="size-4 rounded border"
                            />
                            <label htmlFor="simulate-error" className="text-sm">
                                Simulate error (to see rollback)
                            </label>
                        </div>

                        <div className="space-y-2">
                            {contacts.map((contact) => (
                                <ContactRow key={contact.id} contact={contact}>
                                    {activeTab === 'formComponent' ? (
                                        <Form
                                            action={toggleFavorite(contact.id)}
                                            optimistic={(currentProps) => ({
                                                contacts: withToggledFavorite(currentProps.contacts as ShowcaseContact[], contact.id),
                                            })}
                                            options={{ preserveScroll: true }}
                                            className="contents"
                                        >
                                            <input type="hidden" name="simulate_error" value={simulateError ? '1' : '0'} />
                                            <FavoriteButton contact={contact} type="submit" />
                                        </Form>
                                    ) : (
                                        <FavoriteButton
                                            contact={contact}
                                            type="button"
                                            onClick={() => (activeTab === 'router' ? toggleFavoriteRouter(contact) : toggleFavoriteUseForm(contact))}
                                        />
                                    )}
                                </ContactRow>
                            ))}
                        </div>

                        {contacts.length === 0 && (
                            <p className="py-4 text-center text-sm text-muted-foreground">No contacts found. Seed the database first.</p>
                        )}
                    </FeatureCard>

                    <div className="space-y-6">
                        <FeatureCard infoCard title="Approach Comparison">
                            <div className="space-y-3">
                                <div className={cn('rounded-md bg-muted p-3 text-xs', activeTab === 'router' && 'ring-2 ring-primary')}>
                                    <CodeBlock
                                        title="router.optimistic()"
                                        code={`
                                            router.optimistic((props) => ({
                                              contacts: /* updated */
                                            })).post(url, data)
                                        `}
                                    />
                                </div>
                                <div className={cn('rounded-md bg-muted p-3 text-xs', activeTab === 'useForm' && 'ring-2 ring-primary')}>
                                    <CodeBlock
                                        title="useForm.optimistic()"
                                        code={`
                                            form.optimistic((props) => ({
                                              contacts: /* updated */
                                            })).post(url)
                                        `}
                                    />
                                </div>
                                <div className={cn('rounded-md bg-muted p-3 text-xs', activeTab === 'formComponent' && 'ring-2 ring-primary')}>
                                    <CodeBlock
                                        title="<Form optimistic>"
                                        code={`
                                            <Form optimistic={(props, data) => ({
                                              contacts: /* updated */
                                            })} />
                                        `}
                                    />
                                </div>
                            </div>
                        </FeatureCard>

                        <FeatureCard
                            infoCard
                            title="Event Log"
                            headerAction={
                                <Button variant="ghost" size="sm" onClick={() => setEventLog([])}>
                                    Clear
                                </Button>
                            }
                        >
                            {eventLog.length > 0 ? (
                                <div className="space-y-1">
                                    {eventLog.map((entry) => (
                                        <div
                                            key={entry.id}
                                            className={cn(
                                                'rounded bg-muted px-3 py-1.5 font-mono text-xs',
                                                entry.text.includes('Error') && 'text-red-600 dark:text-red-400',
                                                entry.text.includes('confirmed') && 'text-green-600 dark:text-green-400',
                                            )}
                                        >
                                            {entry.text}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">Toggle a favorite to see events here.</p>
                            )}
                        </FeatureCard>
                    </div>
                </div>
            </div>
        </>
    );
}

OptimisticUpdates.layout = () => ({
    breadcrumbs: [{ title: 'Forms' }, { title: 'Optimistic Updates' }],
});
