import { Head, router, usePage } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { storeFlashData, storeFlashDataError, storeFlashDataWarning } from '@/wayfinder/App/Http/Controllers/Feature/StateController';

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
    const { t } = useTranslation();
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
            log(`Flash received: "${flash.message}" (type: ${flash.type ?? 'default'})`);
        }
    }, [flash, log]);

    useEffect(() => {
        if (!flashListenerActive) {
            return;
        }

        return router.on('flash', (event) => {
            log(`[router.on('flash')] keys: ${Object.keys(event.detail.flash).join(', ')}`);
        });
    }, [flashListenerActive, log]);

    function registerFlashListener() {
        setFlashListenerActive(true);
        log('Flash event listener registered');
    }

    function unregisterFlashListener() {
        setFlashListenerActive(false);
        log('Flash event listener removed');
    }

    return (
        <>
            <Head title={t('Flash Data')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Flash Data" docs="data-props/flash-data" controller="app/Http/Controllers/Feature/StateController.php">
                    One-time messages with <code className="text-xs">Inertia::flash()</code> (server) and{' '}
                    <code className="text-xs">router.flash()</code> (client).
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
                        title="Server-Side Flash"
                        description={
                            <>
                                <code className="text-xs">Inertia::flash('key', 'value')-&gt;back()</code>. Sends flash with a server request.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" onClick={() => router.post(storeFlashData.url(), {}, { preserveScroll: true })}>
                                    Success Flash
                                </Button>
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    onClick={() => router.post(storeFlashDataError.url(), {}, { preserveScroll: true })}
                                >
                                    Error Flash
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.post(storeFlashDataWarning.url(), {}, { preserveScroll: true })}
                                >
                                    Warning Flash
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Each button sends a POST, the server responds with <code>Inertia::flash()</code> and a redirect back.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Client-Side Flash"
                        description={
                            <>
                                <code className="text-xs">router.flash('key', 'value')</code>. Sets flash without a server request.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                <Button variant="outline" size="sm" onClick={() => router.flash({ message: 'Client-side flash!', type: 'success' })}>
                                    Client Flash (object)
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => router.flash('message', 'Hello from the client!')}>
                                    Client Flash (key/value)
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                No server request. Flash data is set directly on the client and available via <code>usePage().flash</code>.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Callback Flash"
                        description={
                            <>
                                <code className="text-xs">{'router.flash((current) => ({ ...current, key: value }))'}</code>. Merge with existing
                                flash.
                            </>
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
                                    Increment Counter
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.flash((current) => ({ ...current, message: 'Merged!', type: 'success' }))}
                                >
                                    Merge Message
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                The callback receives current flash data and returns the new flash state, enabling incremental updates.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Flash Event Listener"
                        description={
                            <>
                                <code className="text-xs">router.on('flash', callback)</code>. Fires whenever flash data is received.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <Badge variant={flashListenerActive ? 'default' : 'secondary'} className="text-xs">
                                    {flashListenerActive ? 'Active' : 'Inactive'}
                                </Badge>
                                {flashListenerActive ? (
                                    <Button variant="outline" size="sm" onClick={unregisterFlashListener}>
                                        Remove
                                    </Button>
                                ) : (
                                    <Button size="sm" onClick={registerFlashListener}>
                                        Register
                                    </Button>
                                )}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Register the listener, then trigger any flash. The event log will show entries from both the{' '}
                                <code className="rounded bg-muted px-1 py-0.5 text-xs">useEffect</code> and the{' '}
                                <code className="rounded bg-muted px-1 py-0.5 text-xs">router.on('flash')</code> listener.
                            </p>
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        title="Current Flash State"
                        description={
                            <>
                                <code className="text-xs">usePage().flash</code>. Reactive access to current flash data.
                            </>
                        }
                    >
                        <CodeBlock code={JSON.stringify(flash, null, 2)} />
                        <p className="mt-2 text-xs text-muted-foreground">
                            Flash data is one-time. It clears after being sent to the client and is not persisted in browser history state.
                        </p>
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
                                    <div key={entry.id} className="rounded bg-muted px-2 py-1 font-mono text-xs">
                                        {entry.text}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-xs text-muted-foreground">Trigger a flash to see events.</p>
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
