import { Head, router, useHttp, useProp } from '@inertiajs/react';
import { Heart, PartyPopper, Rocket, ThumbsUp } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { CodeBlock } from '@/components/code-block';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { addReaction, burstTicks, castVote } from '@/wayfinder/App/Http/Controllers/Feature/LivePropsController';

type Framework = 'vue' | 'react' | 'svelte';
type Reaction = 'thumbsUp' | 'party' | 'heart' | 'rocket';

type LivePropsPageProps = {
    visitor: string;
    votes: Record<Framework, number>;
    yourVote: Framework | null;
    reactions: Record<Reaction, number>;
    ticks: number;
    slowTicks: number;
};

type LogEntry = {
    id: number;
    at: string;
    event: string;
    summary: string | null;
    props: string[];
    carried: boolean;
    mine: boolean;
};

type EventPayload = {
    visitor?: string;
    framework?: Framework;
    reaction?: Reaction;
} | null;

const frameworks: { value: Framework; label: string }[] = [
    { value: 'vue', label: 'Vue' },
    { value: 'react', label: 'React' },
    { value: 'svelte', label: 'Svelte' },
];

const reactionOptions: { value: Reaction; label: string; icon: LucideIcon }[] = [
    { value: 'thumbsUp', label: 'thumbs up', icon: ThumbsUp },
    { value: 'party', label: 'party popper', icon: PartyPopper },
    { value: 'heart', label: 'heart', icon: Heart },
    { value: 'rocket', label: 'rocket', icon: Rocket },
];

// Comptés par prop, à partir des rechargements partiels qu'Inertia lance pour les événements en direct.
const INITIAL_REFRESHES: Record<string, number> = {
    votes: 0,
    reactions: 0,
    ticks: 0,
    slowTicks: 0,
};

function summarize(payload: EventPayload): string | null {
    if (payload?.framework) {
        const framework = frameworks.find((option) => option.value === payload.framework);

        return `${payload.visitor} voted ${framework?.label}`;
    }

    if (payload?.reaction) {
        const reaction = reactionOptions.find((option) => option.value === payload.reaction);

        return `${payload.visitor} sent a ${reaction?.label}`;
    }

    return null;
}

function carriesValues(payload: unknown): boolean {
    const envelope = (payload as { __inertia?: { props?: object } } | null)?.__inertia;

    return envelope?.props !== undefined;
}

function ThrottledCounter({ name, description, value, requests }: { name: string; description: string; value: number; requests: number }) {
    return (
        <div className="space-y-1 rounded-lg border border-black/5 p-3 dark:border-white/5">
            <code className="text-sm font-semibold">{name}</code>
            <p className="text-xs text-muted-foreground">{description}</p>
            <p className="pt-1 text-sm">
                Value: <strong className="tabular-nums">{value}</strong> · Requests: <strong className="tabular-nums">{requests}</strong>
            </p>
        </div>
    );
}

export default function LiveProps({ visitor, votes, yourVote, reactions, ticks, slowTicks }: LivePropsPageProps) {
    const { t } = useTranslation();
    const { loading: votesLoading } = useProp('votes');

    const voteRequest = useHttp({ framework: '', toOthers: false });
    const reactionRequest = useHttp({ reaction: '' });
    const burstRequest = useHttp({});

    const [skipThisTab, setSkipThisTab] = useState(false);
    const [refreshes, setRefreshes] = useState(INITIAL_REFRESHES);
    const [tickEvents, setTickEvents] = useState(0);
    const [log, setLog] = useState<LogEntry[]>([]);
    const nextLogId = useRef(0);

    const totalVotes = Object.values(votes).reduce((sum, count) => sum + count, 0);

    function votePercentage(framework: Framework) {
        return totalVotes === 0 ? 0 : Math.round((votes[framework] / totalVotes) * 100);
    }

    // submit() n'accepte pas de données : transform() fixe le corps de la requête à la valeur
    // que l'utilisateur vient de choisir, sans dépendre du rendu d'un setData().
    function vote(framework: Framework) {
        voteRequest.transform(() => ({ framework, toOthers: skipThisTab }));
        void voteRequest.submit(castVote());
    }

    function react(reaction: Reaction) {
        reactionRequest.transform(() => ({ reaction }));
        void reactionRequest.submit(addReaction());
    }

    function sendBurst() {
        setTickEvents(0);
        setRefreshes((current) => ({ ...current, ticks: 0, slowTicks: 0 }));
        void burstRequest.submit(burstTicks());
    }

    useEffect(() => {
        const stopListeningToLive = router.on('live', (event) => {
            const { event: name, props: liveProps, payload } = event.detail;
            const details = payload as EventPayload;

            if (name.endsWith('CounterTicked')) {
                setTickEvents((count) => count + 1);
            }

            const summary = summarize(details);
            const mine = details?.visitor === visitor;
            const entry: LogEntry = {
                id: nextLogId.current++,
                at: new Date().toLocaleTimeString(),
                event: name.split('\\').pop() ?? name,
                summary,
                props: liveProps,
                carried: carriesValues(payload),
                mine,
            };

            setLog((entries) => [entry, ...entries].slice(0, 8));

            // Signale ce qu'ont fait les autres visiteurs, sans retenir le rafraîchissement.
            if (summary && !mine) {
                toast(summary);
            }
        });

        const stopListeningToStart = router.on('start', (event) => {
            const { method, only } = event.detail.visit;

            if (method !== 'get') {
                return;
            }

            const refreshed = only.filter((prop) => prop in INITIAL_REFRESHES);

            if (refreshed.length > 0) {
                setRefreshes((current) => ({ ...current, ...Object.fromEntries(refreshed.map((prop) => [prop, current[prop] + 1])) }));
            }
        });

        return () => {
            stopListeningToLive();
            stopListeningToStart();
        };
    }, [visitor]);

    return (
        <>
            <Head title={t('Live Props')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader title="Live Props" docs="data-props/live-props" controller="app/Http/Controllers/Feature/LivePropsController.php">
                    Props that refresh themselves when a broadcast event fires, delivered here over Laravel Reverb. Every visitor listens on the same
                    public channel, so open this page in a second tab, or just watch other visitors&apos; votes come in.
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title="Shared Poll"
                        badge="v3.11"
                        description={
                            <>
                                A vote broadcasts <code className="text-xs">VoteCast</code>, and every page on the channel reloads its{' '}
                                <code className="text-xs">votes</code> and <code className="text-xs">yourVote</code> props. The latter is resolved for
                                each visitor, which a value carried by the event could not be.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="space-y-3">
                                {frameworks.map((framework) => (
                                    <div key={framework.value} className="space-y-1">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="font-medium">{framework.label}</span>
                                            <span className="text-muted-foreground tabular-nums" data-test={`votes-${framework.value}`}>
                                                {votes[framework.value]} {votes[framework.value] === 1 ? 'vote' : 'votes'}
                                            </span>
                                        </div>
                                        <div className="h-2 overflow-hidden rounded-full bg-muted">
                                            <div
                                                className="h-full rounded-full bg-primary transition-all duration-500"
                                                style={{ width: `${votePercentage(framework.value)}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <p className="text-sm" data-test="your-vote">
                                You are <strong>{visitor}</strong>.{' '}
                                {yourVote ? (
                                    <>
                                        Your vote: <strong>{frameworks.find((framework) => framework.value === yourVote)?.label}</strong>. Voting
                                        again moves it.
                                    </>
                                ) : (
                                    <>You haven&apos;t voted yet.</>
                                )}
                            </p>

                            <div className="flex flex-wrap items-center gap-2">
                                {frameworks.map((framework) => (
                                    <Button
                                        key={framework.value}
                                        size="sm"
                                        variant={yourVote === framework.value ? 'default' : 'outline'}
                                        onClick={() => vote(framework.value)}
                                    >
                                        Vote {framework.label}
                                    </Button>
                                ))}
                                {votesLoading && <Badge variant="secondary">Refreshing...</Badge>}
                            </div>

                            <div className="flex items-center gap-3">
                                <Button size="sm" variant={skipThisTab ? 'default' : 'outline'} onClick={() => setSkipThisTab((skip) => !skip)}>
                                    Skip this tab: {skipThisTab ? 'On' : 'Off'}
                                </Button>
                                <p className="text-xs text-muted-foreground">
                                    Broadcasts with <code>toOthers()</code>, so only other tabs and visitors refresh.
                                </p>
                            </div>

                            <CodeBlock
                                code={`
                                    'votes' => Inertia::live(
                                        fn () => $this->votes(),
                                        on: VoteCast::class,
                                    ),

                                    'yourVote' => Inertia::live(
                                        fn () => $this->voteOf($visitor),
                                        on: VoteCast::class,
                                    ),
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Broadcast Values"
                        description={
                            <>
                                <code className="text-xs">ReactionAdded</code> carries the new counts with{' '}
                                <code className="text-xs">Inertia::broadcastProps()</code>, so pages write them in without making a request.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                {reactionOptions.map(({ value, label, icon: Icon }) => (
                                    <Button
                                        key={value}
                                        variant="outline"
                                        className="tabular-nums"
                                        aria-label={`Send a ${label}`}
                                        onClick={() => react(value)}
                                    >
                                        <Icon />
                                        <span data-test={`reactions-${value}`}>{reactions[value]}</span>
                                    </Button>
                                ))}
                            </div>

                            <p className="text-sm">
                                Requests made for <code className="text-xs">reactions</code>:{' '}
                                <strong className="tabular-nums" data-test="reaction-requests">
                                    {refreshes.reactions}
                                </strong>
                            </p>

                            <CodeBlock
                                code={`
                                    public function broadcastWith(): array
                                    {
                                        return Inertia::broadcastProps([
                                            'reactions' => $this->reactions,
                                        ]);
                                    }
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Throttling"
                        description="Each live prop refreshes at most once per second by default. Events that arrive in between are collected into the next request."
                    >
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Button onClick={sendBurst}>Send 20 Events</Button>
                                <span className="text-xs text-muted-foreground">One every 200ms, for everyone on the page.</span>
                            </div>

                            <p className="text-sm">
                                Events received:{' '}
                                <strong className="tabular-nums" data-test="tick-events">
                                    {tickEvents}
                                </strong>
                            </p>

                            <div className="grid gap-3 sm:grid-cols-2">
                                <ThrottledCounter
                                    name="ticks"
                                    description="Default throttle of one second."
                                    value={ticks}
                                    requests={refreshes.ticks}
                                />
                                <ThrottledCounter
                                    name="slowTicks"
                                    description="Its own throttle of three seconds."
                                    value={slowTicks}
                                    requests={refreshes.slowTicks}
                                />
                            </div>

                            <CodeBlock
                                code={`
                                    'slowTicks' => Inertia::live(
                                        fn () => $this->ticks(),
                                        on: CounterTicked::class,
                                        throttle: 3000,
                                    ),
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        title="Live Events"
                        description={
                            <>
                                Inertia fires a <code className="text-xs">live</code> event before each refresh, with the props, channel, event name
                                and payload. This page listens to notice what other visitors did, and the refresh goes ahead as usual. Returning{' '}
                                <code className="text-xs">false</code> would cancel it.
                            </>
                        }
                    >
                        <div className="space-y-4">
                            <p className="text-sm text-muted-foreground">
                                Vote or react from another browser, or a private window, to see a notice pop up.
                            </p>

                            <CodeBlock
                                code={`
                                    useEffect(() => {
                                      return router.on('live', (event) => {
                                        const { visitor, framework } = event.detail.payload

                                        notify(\`\${visitor} voted \${framework}\`)
                                      })
                                    }, [])
                                `}
                            />
                        </div>
                    </FeatureCard>

                    <FeatureCard infoCard className="lg:col-span-2" title="Event Log" description="Broadcast events this tab received, newest first.">
                        <ul className="space-y-1 font-mono text-xs">
                            {log.map((entry) => (
                                <li key={entry.id} className="flex flex-wrap items-center gap-2">
                                    <span className="text-muted-foreground">{entry.at}</span>
                                    <span className="font-semibold">{entry.event}</span>
                                    {entry.summary && <span>{entry.summary}</span>}
                                    <span className="text-muted-foreground">{entry.props.join(', ')}</span>
                                    {entry.mine && <Badge>you</Badge>}
                                    {entry.carried && <Badge variant="secondary">carried values</Badge>}
                                </li>
                            ))}
                            {log.length === 0 && <li className="text-muted-foreground">Nothing yet. Vote, react, or send a burst.</li>}
                        </ul>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

LiveProps.layout = () => ({
    breadcrumbs: [{ title: 'Data Loading' }, { title: 'Live Props' }],
});
