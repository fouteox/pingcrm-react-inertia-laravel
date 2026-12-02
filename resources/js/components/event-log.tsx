import { type ReactNode, useState, useSyncExternalStore } from 'react';
import { FeatureCard } from '@/components/feature-card';
import { Button } from '@/components/ui/button';
import { usePageTranslation } from '@/hooks/use-page-translation';
import fr from './event-log.fr';

type EventLogEntry = { id: number; text: string };

type EventLog = ReturnType<typeof createEventLog>;

const MAX_ENTRIES = 20;
const NO_ENTRIES: EventLogEntry[] = [];

/**
 * Journal tenu hors de l'état React : créé au niveau d'un module, il survit au
 * remontage de la page. Seuls des gestionnaires d'événements y écrivent, il
 * reste donc vide côté serveur.
 */
export function createEventLog() {
    let entries = NO_ENTRIES;
    let nextId = 0;
    const subscribers = new Set<VoidFunction>();

    function publish(next: EventLogEntry[]) {
        entries = next;

        for (const notify of subscribers) {
            notify();
        }
    }

    return {
        subscribe(notify: VoidFunction) {
            subscribers.add(notify);

            return () => {
                subscribers.delete(notify);
            };
        },
        getEntries: () => entries,
        log(event: string, detail?: string) {
            const text = `${new Date().toLocaleTimeString()} - ${event}${detail ? `: ${detail}` : ''}`;

            publish([{ id: nextId++, text }, ...entries].slice(0, MAX_ENTRIES));
        },
        clear: () => publish(NO_ENTRIES),
    };
}

const getServerEntries = () => NO_ENTRIES;

/** Sans argument, le journal est propre à l'instance de la page et disparaît avec elle. */
export function useEventLog(shared?: EventLog) {
    const [eventLog] = useState(() => shared ?? createEventLog());
    const entries = useSyncExternalStore(eventLog.subscribe, eventLog.getEntries, getServerEntries);

    return { entries, log: eventLog.log, clear: eventLog.clear };
}

type EventLogCardProps = {
    entries: EventLogEntry[];
    onClear: () => void;
    description?: ReactNode;
    /** Contenu affiché tant que le journal est vide. */
    empty: ReactNode;
};

export function EventLogCard({ entries, onClear, description, empty }: EventLogCardProps) {
    const { t } = usePageTranslation(fr);

    return (
        <FeatureCard
            infoCard
            className="lg:col-span-2"
            title={t('Event Log')}
            description={description}
            headerAction={
                <Button variant="ghost" size="sm" onClick={onClear}>
                    {t('Clear')}
                </Button>
            }
        >
            {entries.length > 0 ? (
                <div className="max-h-64 space-y-1 overflow-y-auto">
                    {entries.map((entry) => (
                        <div key={entry.id} className="rounded bg-muted px-2 py-1 font-mono text-xs">
                            {entry.text}
                        </div>
                    ))}
                </div>
            ) : (
                empty
            )}
        </FeatureCard>
    );
}
