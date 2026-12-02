import { Head, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type PropMergingPageProps = {
    notifications: Array<{ id: number; message: string; type: string }>;
    activities: Array<{ id: number; action: string; subject: string; time: string }>;
    contacts: Array<{ id: number; name: string; updated: string }>;
    timestamp: string;
};

function notificationBadgeVariant(type: string): 'default' | 'destructive' | 'secondary' {
    if (type === 'success') {
        return 'default';
    }

    return type === 'warning' ? 'destructive' : 'secondary';
}

export default function PropMerging({ notifications, activities, contacts }: PropMergingPageProps) {
    const { t } = useTranslation();

    function addNotification() {
        router.reload({ only: ['notifications', 'timestamp'] });
    }

    function resetNotifications() {
        router.reload({ reset: ['notifications'], only: ['notifications', 'timestamp'] });
    }

    function addActivity() {
        router.reload({ only: ['activities', 'timestamp'] });
    }

    function resetActivities() {
        router.reload({ reset: ['activities'], only: ['activities', 'timestamp'] });
    }

    function fetchNextContact() {
        router.reload({ only: ['contacts', 'timestamp'] });
    }

    function resetContacts() {
        router.reload({ reset: ['contacts'], only: ['contacts', 'timestamp'] });
    }

    const latestContactTimestamp = contacts.reduce<string | null>(
        (latest, contact) => (latest === null || contact.updated > latest ? contact.updated : latest),
        null,
    );

    return (
        <>
            <Head title={t('Prop Merging')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Prop Merging"
                    docs="data-props/merging-props"
                    controller="app/Http/Controllers/Feature/DataLoadingController.php"
                >
                    Server-side merge strategies with <code className="text-xs">Inertia::merge()</code>. New items are appended instead of replacing
                    during partial reloads.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        infoCard
                        title="Notifications"
                        headerAction={<Badge variant="secondary">{notifications.length} total</Badge>}
                        description={
                            <>
                                <code className="text-xs">Inertia::merge()</code> appends new items to the existing array on each partial reload.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" onClick={addNotification}>
                                    Add Notification
                                </Button>
                                <Button size="sm" variant="outline" onClick={resetNotifications}>
                                    Reset
                                </Button>
                            </div>

                            {notifications.length > 0 ? (
                                <div className="space-y-2">
                                    {notifications.map((notification) => (
                                        <div
                                            key={notification.id}
                                            className="flex items-center justify-between rounded border border-black/10 px-3 py-2 dark:border-white/10"
                                        >
                                            <span className="text-sm">{notification.message}</span>
                                            <Badge variant={notificationBadgeVariant(notification.type)} className="text-xs">
                                                {notification.type}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">{'Click "Add Notification" to start appending.'}</p>
                            )}
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        title="Prepend"
                        headerAction={<Badge variant="secondary">{activities.length} total</Badge>}
                        description={
                            <>
                                <code className="text-xs">{'Inertia::merge([...])->prepend()'}</code> adds new items to the beginning of the array.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" onClick={addActivity}>
                                    Log Activity
                                </Button>
                                <Button size="sm" variant="outline" onClick={resetActivities}>
                                    Reset
                                </Button>
                            </div>

                            {activities.length > 0 ? (
                                <div className="space-y-2">
                                    {activities.map((activity) => (
                                        <div
                                            key={activity.id}
                                            className="flex items-center justify-between rounded border border-black/10 px-3 py-2 dark:border-white/10"
                                        >
                                            <span className="text-sm">
                                                {activity.action} {activity.subject}
                                            </span>
                                            <Badge variant="outline" className="font-mono text-xs">
                                                {activity.time}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">{'Click "Log Activity" to start prepending.'}</p>
                            )}
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        title="matchOn (Dedup by ID)"
                        headerAction={<Badge variant="secondary">{contacts.length} / 5 contacts</Badge>}
                        description={
                            <>
                                <code className="text-xs">{"Inertia::merge([...])->matchOn('id')"}</code>. New items are appended and existing items
                                are updated in place, all in a single merge.
                            </>
                        }
                    >
                        <div className="space-y-3">
                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" onClick={fetchNextContact}>
                                    Fetch Next Contact
                                </Button>
                                <Button size="sm" variant="outline" onClick={resetContacts}>
                                    Reset
                                </Button>
                            </div>

                            {contacts.length > 0 ? (
                                <div className="space-y-2">
                                    {contacts.map((contact) => (
                                        <div
                                            key={contact.id}
                                            className={cn(
                                                'flex items-center justify-between rounded px-3 py-2',
                                                contact.updated === latestContactTimestamp
                                                    ? 'border border-blue-200 bg-blue-50/50 dark:border-blue-800 dark:bg-blue-950/50'
                                                    : 'border border-black/10 dark:border-white/10',
                                            )}
                                        >
                                            <div>
                                                <span className="text-sm font-medium">{contact.name}</span>
                                                <span className="ml-2 text-xs text-muted-foreground">ID: {contact.id}</span>
                                            </div>
                                            <Badge variant="outline" className="font-mono text-xs">
                                                {contact.updated}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">{'Click "Fetch Next Contact" to start loading.'}</p>
                            )}

                            <div className="rounded-lg border border-black/5 bg-neutral-50/80 p-3 font-mono text-xs dark:border-white/5 dark:bg-neutral-900/80">
                                <p>
                                    Each fetch returns all known contacts with fresh timestamps plus one new contact. <code>matchOn('id')</code>{' '}
                                    handles both at once: new IDs are appended, existing IDs are updated in place (blue highlight). After 5 fetches
                                    the pool is full, so every fetch only updates.
                                </p>
                            </div>
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

PropMerging.layout = () => ({
    breadcrumbs: [{ title: 'Data Loading' }, { title: 'Prop Merging' }],
});
