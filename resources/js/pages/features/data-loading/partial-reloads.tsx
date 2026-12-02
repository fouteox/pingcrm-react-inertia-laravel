import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type PartialReloadsPageProps = {
    users: Array<{ id: number; name: string; role: string }>;
    stats: { total: number; favorites: number };
    timestamp: string;
    randomNumber: number;
};

type LogEntry = { id: number; text: string };

export default function PartialReloads({ users, stats, timestamp, randomNumber }: PartialReloadsPageProps) {
    const { t } = useTranslation();
    const [eventLog, setEventLog] = useState<LogEntry[]>([]);

    function log(message: string) {
        const text = `${new Date().toLocaleTimeString()} - ${message}`;

        setEventLog((entries) => [{ id: (entries[0]?.id ?? 0) + 1, text }, ...entries].slice(0, 10));
    }

    return (
        <>
            <Head title={t('Partial Reloads')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="Partial Reloads"
                    docs="data-props/partial-reloads"
                    controller="app/Http/Controllers/Feature/DataLoadingController.php"
                >
                    Selectively reload specific props using <code className="text-xs">only</code> and <code className="text-xs">except</code>.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title="Current Props" description="Each prop updates independently when reloaded.">
                        <div className="space-y-4">
                            <div>
                                <h4 className="mb-1 text-sm font-semibold">Users</h4>
                                <div className="space-y-1">
                                    {users.map((user) => (
                                        <div key={user.id} className="flex items-center justify-between rounded bg-muted/50 px-2 py-1 text-sm">
                                            <span>{user.name}</span>
                                            <Badge variant="outline" className="text-xs">
                                                {user.role}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h4 className="mb-1 text-sm font-semibold">Stats</h4>
                                <div className="flex gap-3">
                                    <Badge variant="secondary">Total: {stats.total}</Badge>
                                    <Badge variant="secondary">Favorites: {stats.favorites}</Badge>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div>
                                    <span className="text-xs text-muted-foreground">Timestamp</span>
                                    <p className="font-mono text-sm">{timestamp}</p>
                                </div>
                                <div>
                                    <span className="text-xs text-muted-foreground">Random</span>
                                    <p className="font-mono text-sm">{randomNumber}</p>
                                </div>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Reload Controls"
                        description={
                            <>
                                Use <code className="text-xs">only</code> and <code className="text-xs">except</code> to target specific props.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">{'router.reload({ only: [...] })'}</h4>
                                <div className="flex flex-wrap gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            router.reload({
                                                only: ['timestamp', 'randomNumber'],
                                                onSuccess: () => log('Reloaded: timestamp + randomNumber'),
                                            })
                                        }
                                    >
                                        only: timestamp + random
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            router.reload({
                                                only: ['stats'],
                                                onSuccess: () => log('Reloaded: stats'),
                                            })
                                        }
                                    >
                                        only: stats
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            router.reload({
                                                only: ['users'],
                                                onSuccess: () => log('Reloaded: users'),
                                            })
                                        }
                                    >
                                        only: users
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">{'router.reload({ except: [...] })'}</h4>
                                <div className="flex flex-wrap gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            router.reload({
                                                except: ['users'],
                                                onSuccess: () => log('Reloaded all except: users'),
                                            })
                                        }
                                    >
                                        except: users
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            router.reload({
                                                except: ['stats', 'users'],
                                                onSuccess: () => log('Reloaded all except: stats + users'),
                                            })
                                        }
                                    >
                                        except: stats + users
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">Full Reload</h4>
                                <Button onClick={() => router.reload({ onSuccess: () => log('Full reload') })}>Reload All Props</Button>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        className="lg:col-span-2"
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
                                    <div key={entry.id} className="rounded bg-muted px-2 py-1 font-mono text-xs">
                                        {entry.text}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-muted-foreground">Click buttons above to see reload events.</p>
                        )}
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

PartialReloads.layout = () => ({
    breadcrumbs: [{ title: 'Data Loading' }, { title: 'Partial Reloads' }],
});
