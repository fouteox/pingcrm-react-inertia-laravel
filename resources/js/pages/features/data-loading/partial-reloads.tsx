import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import fr from './partial-reloads.fr';

type PartialReloadsPageProps = {
    users: Array<{ id: number; name: string; role: string }>;
    stats: { total: number; favorites: number };
    timestamp: string;
    randomNumber: number;
};

type LogEntry = { id: number; text: string };

export default function PartialReloads({ users, stats, timestamp, randomNumber }: PartialReloadsPageProps) {
    const { t } = usePageTranslation(fr);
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
                    <Rich text="Selectively reload specific props using <code>only</code> and <code>except</code>." />
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard title={t('Current Props')} description={t('Each prop updates independently when reloaded.')}>
                        <div className="space-y-4">
                            <div>
                                <h4 className="mb-1 text-sm font-semibold">{t('Users')}</h4>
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
                                <h4 className="mb-1 text-sm font-semibold">{t('Stats')}</h4>
                                <div className="flex gap-3">
                                    <Badge variant="secondary">
                                        {t('Total:')} {stats.total}
                                    </Badge>
                                    <Badge variant="secondary">
                                        {t('Favorites:')} {stats.favorites}
                                    </Badge>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div>
                                    <span className="text-xs text-muted-foreground">{t('Timestamp')}</span>
                                    <p className="font-mono text-sm">{timestamp}</p>
                                </div>
                                <div>
                                    <span className="text-xs text-muted-foreground">{t('Random')}</span>
                                    <p className="font-mono text-sm">{randomNumber}</p>
                                </div>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Reload Controls')}
                        description={<Rich text="Use <code>only</code> and <code>except</code> to target specific props." />}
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
                                                onSuccess: () => log(t('Reloaded: {{props}}', { props: 'timestamp + randomNumber' })),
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
                                                onSuccess: () => log(t('Reloaded: {{props}}', { props: 'stats' })),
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
                                                onSuccess: () => log(t('Reloaded: {{props}}', { props: 'users' })),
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
                                                onSuccess: () => log(t('Reloaded all except: {{props}}', { props: 'users' })),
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
                                                onSuccess: () => log(t('Reloaded all except: {{props}}', { props: 'stats + users' })),
                                            })
                                        }
                                    >
                                        except: stats + users
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h4 className="text-sm font-semibold">{t('Full Reload')}</h4>
                                <Button onClick={() => router.reload({ onSuccess: () => log(t('Full reload')) })}>{t('Reload All Props')}</Button>
                            </div>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        className="lg:col-span-2"
                        title={t('Event Log')}
                        headerAction={
                            <Button variant="ghost" size="sm" onClick={() => setEventLog([])}>
                                {t('Clear')}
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
                            <p className="text-xs text-muted-foreground">{t('Click buttons above to see reload events.')}</p>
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
