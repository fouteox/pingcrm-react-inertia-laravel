import { Link, usePage } from '@inertiajs/react';
import { Hash, Timer } from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import { FeatureHeader } from '@/components/feature-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePageTranslation } from '@/hooks/use-page-translation';
import { cn } from '@/lib/utils';
import { persistentLayouts, persistentLayoutsPageTwo } from '@/wayfinder/App/Http/Controllers/Feature/LayoutController';
import contacts from '@/wayfinder/routes/contacts';
import fr from './persistent-demo-layout.fr';

/**
 * Layout de démonstration, à imbriquer sous AppLayout :
 * `Page.layout = [[AppLayout, { breadcrumbs }], PersistentDemoLayout]`.
 * Inertia rend alors les deux layouts hors de la page et React les garde
 * montés tant que la page suivante déclare la même pile.
 */
export default function PersistentDemoLayout({ children }: { children: ReactNode }) {
    const { t } = usePageTranslation(fr);
    const [elapsed, setElapsed] = useState(0);
    const [counter, setCounter] = useState(0);
    const currentPath = usePage().url;

    useEffect(() => {
        const interval = setInterval(() => setElapsed((seconds) => seconds + 1), 1000);

        return () => clearInterval(interval);
    }, []);

    const formattedTime = `${Math.floor(elapsed / 60)}:${(elapsed % 60).toString().padStart(2, '0')}`;

    const pages = [
        { label: t('Page 1'), route: persistentLayouts },
        { label: t('Page 2'), route: persistentLayoutsPageTwo },
    ];

    return (
        <div className="flex h-full flex-1 flex-col gap-6">
            <FeatureHeader
                title="Persistent Layouts"
                docs="the-basics/layouts#persistent-layouts"
                controller="app/Http/Controllers/Feature/LayoutController.php"
            >
                {t('Layout state survives page navigations. The stopwatch and counter below live in the layout and persist as you switch pages.')}
            </FeatureHeader>

            <div className="flex flex-col gap-4 rounded-xl border border-black/10 bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <Timer className="size-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{t('Stopwatch')}</span>
                        <Badge variant="secondary" className="font-mono text-base">
                            {formattedTime}
                        </Badge>
                    </div>

                    <div className="flex items-center gap-2">
                        <Hash className="size-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{t('Counter')}</span>
                        <Button
                            variant="outline"
                            size="sm"
                            className="size-7 p-0"
                            aria-label={t('Decrement layout counter')}
                            onClick={() => setCounter((count) => count - 1)}
                        >
                            -
                        </Button>
                        <Badge variant="secondary" className="font-mono text-base" data-test="layout-counter">
                            {counter}
                        </Badge>
                        <Button
                            variant="outline"
                            size="sm"
                            className="size-7 p-0"
                            aria-label={t('Increment layout counter')}
                            onClick={() => setCounter((count) => count + 1)}
                        >
                            +
                        </Button>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {pages.map(({ label, route }) => (
                        <Link
                            key={label}
                            href={route()}
                            className={cn(
                                'inline-flex items-center rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                                currentPath === route.url()
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted text-muted-foreground hover:bg-accent hover:text-foreground',
                            )}
                        >
                            {label}
                        </Link>
                    ))}
                    <Link
                        href={contacts.index()}
                        className="inline-flex items-center rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground"
                    >
                        {t('Leave layout')} &rarr;
                    </Link>
                </div>
            </div>

            {children}
        </div>
    );
}
