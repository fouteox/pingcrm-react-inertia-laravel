import { Head, router, usePage } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { cn } from '@/lib/utils';
import { storeFlashData, storeFlashDataError, storeFlashDataWarning } from '@/wayfinder/App/Http/Controllers/Feature/StateController';
import fr from './flash-data.fr';

type LogEntry = {
    id: number;
    text: string;
};

const MAX_LOG_ENTRIES = 15;

const FLASH_BANNER_CLASS_NAMES = {
    success: 'border-green-200 bg-green-50 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200',
    error: 'border-red-200 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200',
    warning: 'border-yellow-200 bg-yellow-50 text-yellow-800 dark:border-yellow-800 dark:bg-yellow-950 dark:text-yellow-200',
    default: 'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200',
};

export default function FlashData() {
    const { t } = usePageTranslation(fr);
    const { flash } = usePage();

    const [eventLog, setEventLog] = useState<LogEntry[]>([]);
    const [flashListenerActive, setFlashListenerActive] = useState(false);
    const nextEntryId = useRef(0);
    const previousFlash = useRef(flash);

    const log = useCallback((message: string) => {
        const entry = { id: nextEntryId.current++, text: `${new Date().toLocaleTimeString()} - ${message}` };

        setEventLog((entries) => [entry, ...entries].slice(0, MAX_LOG_ENTRIES));
    }, []);

    // Équivalent du `watch` de l'amont, qui n'est pas immédiat : le flash présent au montage n'est pas journalisé.
    useEffect(() => {
        if (previousFlash.current === flash) {
            return;
        }

        previousFlash.current = flash;

        if (flash.message) {
            log(t('Flash received: "{{message}}" (type: {{type}})', { message: flash.message, type: flash.type ?? 'default' }));
        }
    }, [flash, log, t]);

    useEffect(() => {
        if (!flashListenerActive) {
            return;
        }

        return router.on('flash', (event) => {
            log(t("[router.on('flash')] keys: {{keys}}", { keys: Object.keys(event.detail.flash).join(', ') }));
        });
    }, [flashListenerActive, log, t]);

    function registerFlashListener() {
        setFlashListenerActive(true);
        log(t('Flash event listener registered'));
    }

    function unregisterFlashListener() {
        setFlashListenerActive(false);
        log(t('Flash event listener removed'));
    }

    return (
        <>
            <Head title={t('Flash Data')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Flash Data" docs="data-props/flash-data" controller="app/Http/Controllers/Feature/StateController.php">
                    <Rich text="One-time messages with <code>Inertia::flash()</code> (server) and <code>router.flash()</code> (client)." />
                </FeatureHeader>

                {flash.message && (
                    <div className={cn('rounded-lg border p-3 text-sm', FLASH_BANNER_CLASS_NAMES[flash.type ?? 'default'])}>
                        <div className="flex items-center gap-2">
                            <span>{flash.message}</span>
                            <Badge variant="outline" className="text-xs">
                                {flash.type ?? 'default'}
                            </Badge>
                        </div>
                    </div>
                )}

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('Server-Side Flash')}
                        description={<Rich text={"<code>Inertia::flash('key', 'value')-&gt;back()</code>. Sends flash with a server request."} />}
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" onClick={() => router.post(storeFlashData.url(), {}, { preserveScroll: true })}>
                                    {t('Success Flash')}
                                </Button>
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    onClick={() => router.post(storeFlashDataError.url(), {}, { preserveScroll: true })}
                                >
                                    {t('Error Flash')}
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.post(storeFlashDataWarning.url(), {}, { preserveScroll: true })}
                                >
                                    {t('Warning Flash')}
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text="Each button sends a POST, the server responds with <plain>Inertia::flash()</plain> and a redirect back."
                                    components={{ plain: <code /> }}
                                />
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Client-Side Flash')}
                        description={<Rich text="<code>router.flash('key', 'value')</code>. Sets flash without a server request." />}
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.flash({ message: t('Client-side flash!'), type: 'success' })}
                                >
                                    {t('Client Flash (object)')}
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => router.flash('message', t('Hello from the client!'))}>
                                    {t('Client Flash (key/value)')}
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text="No server request. Flash data is set directly on the client and available via <plain>usePage().flash</plain>."
                                    components={{ plain: <code /> }}
                                />
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Callback Flash')}
                        description={
                            <Rich text={'<code>router.flash((current) =&gt; ({ ...current, key: value }))</code>. Merge with existing flash.'} />
                        }
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                        router.flash((current) => ({
                                            ...current,
                                            counter: (typeof current.counter === 'number' ? current.counter : 0) + 1,
                                        }))
                                    }
                                >
                                    {t('Increment Counter')}
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.flash((current) => ({ ...current, message: t('Merged!'), type: 'success' }))}
                                >
                                    {t('Merge Message')}
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {t('The callback receives current flash data and returns the new flash state, enabling incremental updates.')}
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title={t('Flash Event Listener')}
                        description={<Rich text="<code>router.on('flash', callback)</code>. Fires whenever flash data is received." />}
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <Badge variant={flashListenerActive ? 'default' : 'secondary'} className="text-xs">
                                    {flashListenerActive ? t('Active') : t('Inactive')}
                                </Badge>
                                {flashListenerActive ? (
                                    <Button variant="outline" size="sm" onClick={unregisterFlashListener}>
                                        {t('Remove')}
                                    </Button>
                                ) : (
                                    <Button size="sm" onClick={registerFlashListener}>
                                        {t('Register')}
                                    </Button>
                                )}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                <Rich
                                    text="Register the listener, then trigger any flash. The event log will show entries from both the <chip>useEffect</chip> and the <chip>router.on('flash')</chip> listener."
                                    components={{ chip: <code className="rounded bg-muted px-1 py-0.5 text-xs" /> }}
                                />
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        title={t('Current Flash State')}
                        description={<Rich text="<code>usePage().flash</code>. Reactive access to current flash data." />}
                    >
                        <CodeBlock code={JSON.stringify(flash, null, 2)} />
                        <p className="mt-2 text-xs text-muted-foreground">
                            {t('Flash data is one-time. It clears after being sent to the client and is not persisted in browser history state.')}
                        </p>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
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
                            <p className="text-xs text-muted-foreground">{t('Trigger a flash to see events.')}</p>
                        )}
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

FlashData.layout = () => ({
    breadcrumbs: [{ title: 'State Management' }, { title: 'Flash Data' }],
});
