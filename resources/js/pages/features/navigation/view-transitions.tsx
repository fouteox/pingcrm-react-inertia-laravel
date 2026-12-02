import { Head, Link, router } from '@inertiajs/react';
import { FeatureCard } from '@/components/feature-card';
import { FeatureHeader } from '@/components/feature-header';
import { Button } from '@/components/ui/button';
import { Rich, usePageTranslation } from '@/hooks/use-page-translation';
import { viewTransitions } from '@/wayfinder/App/Http/Controllers/Feature/NavigationController';
import { dashboard } from '@/wayfinder/routes';
import contacts from '@/wayfinder/routes/contacts';
import organizations from '@/wayfinder/routes/organizations';
import fr from './view-transitions.fr';

const PAGES = [
    { title: 'Dashboard', href: dashboard.url() },
    { title: 'Contacts', href: contacts.index.url() },
    { title: 'Organizations', href: organizations.index.url() },
    { title: 'This Page', href: viewTransitions.url() },
];

const PAGE_LINK =
    'flex items-center rounded-md border border-black/10 bg-background px-4 py-2 text-sm transition-colors hover:bg-accent dark:border-white/10';

export default function ViewTransitions() {
    const { t } = usePageTranslation(fr);

    return (
        <>
            <Head title={t('View Transitions')} />

            <div className="flex h-full flex-1 flex-col gap-6">
                <FeatureHeader
                    title="View Transitions"
                    docs="the-basics/view-transitions"
                    controller="app/Http/Controllers/Feature/NavigationController.php"
                >
                    {t(
                        "Use the browser's native View Transitions API for smooth page navigation animations. Falls back to standard transitions in unsupported browsers.",
                    )}
                </FeatureHeader>

                <div className="grid gap-6 lg:grid-cols-2">
                    <FeatureCard
                        title={t('With View Transitions')}
                        description={
                            <Rich
                                text="These links use <code>viewTransition</code> for a smooth cross-fade animation."
                                components={{ code: <code className="rounded bg-muted px-1 py-0.5 text-xs" /> }}
                            />
                        }
                    >
                        <div className="space-y-2">
                            {PAGES.map((page) => (
                                <Link key={page.href} href={page.href} viewTransition className={PAGE_LINK}>
                                    {t(page.title)}
                                </Link>
                            ))}
                        </div>
                    </FeatureCard>

                    <FeatureCard title={t('Without View Transitions')} description={t('Standard navigation. No cross-fade animation.')}>
                        <div className="space-y-2">
                            {PAGES.map((page) => (
                                <Link key={page.href} href={page.href} className={PAGE_LINK}>
                                    {t(page.title)}
                                </Link>
                            ))}
                        </div>
                    </FeatureCard>

                    <FeatureCard
                        infoCard
                        className="lg:col-span-2"
                        title={t('Programmatic Visits')}
                        description={
                            <Rich
                                text="Use <code>router.visit(url, { viewTransition: true })</code> for programmatic navigation with transitions."
                                components={{ code: <code className="rounded bg-muted px-1 py-0.5 text-xs" /> }}
                            />
                        }
                    >
                        <div className="flex flex-wrap gap-2">
                            {PAGES.map((page) => (
                                <Button key={page.href} variant="outline" onClick={() => router.visit(page.href, { viewTransition: true })}>
                                    {t(page.title)}
                                </Button>
                            ))}
                        </div>
                    </FeatureCard>
                </div>
            </div>
        </>
    );
}

ViewTransitions.layout = () => ({
    breadcrumbs: [{ title: 'Navigation' }, { title: 'View Transitions' }],
});
