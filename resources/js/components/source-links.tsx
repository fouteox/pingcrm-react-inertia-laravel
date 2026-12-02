import { usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

const REPOSITORY_URL = 'https://github.com/fouteox/pingcrm-react-inertia-laravel/blob/main';

type SourceLinksProps = {
    /** Chemin de la page de documentation Inertia v3, par exemple « data-props/deferred-props », ou adresse complète d'une autre documentation. */
    docs?: string;
    /** Chemin du contrôleur dans le dépôt. */
    controller?: string;
};

export function SourceLinks({ docs, controller }: SourceLinksProps) {
    const { t } = useTranslation();
    const { component } = usePage();

    const links = [
        docs ? { label: t('Docs'), href: docs.startsWith('https://') ? docs : `https://inertiajs.com/docs/v3/${docs}` } : null,
        { label: t('React page'), href: `${REPOSITORY_URL}/resources/js/pages/${component}.tsx` },
        controller ? { label: t('Controller'), href: `${REPOSITORY_URL}/${controller}` } : null,
    ].filter((link) => link !== null);

    return (
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
            {links.map((link) => (
                <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground underline decoration-muted-foreground/50 hover:text-foreground hover:decoration-foreground"
                >
                    {link.label}
                </a>
            ))}
        </div>
    );
}
