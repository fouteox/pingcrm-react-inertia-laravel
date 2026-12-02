import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { SourceLinks } from '@/components/source-links';

type FeatureHeaderProps = {
    /** Titre en anglais, clé de traduction partagée avec la navigation. */
    title: string;
    docs?: string;
    controller?: string;
    children?: ReactNode;
};

export function FeatureHeader({ title, docs, controller, children }: FeatureHeaderProps) {
    const { t } = useTranslation();

    return (
        <div>
            <h1 className="text-2xl font-semibold tracking-tight">{t(title)}</h1>
            <p className="text-muted-foreground">{children}</p>
            <SourceLinks docs={docs} controller={controller} />
        </div>
    );
}
