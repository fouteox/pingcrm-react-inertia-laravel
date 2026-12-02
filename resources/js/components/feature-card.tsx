import type { ComponentProps, ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type FeatureCardProps = Omit<ComponentProps<typeof Card>, 'title'> & {
    title: ReactNode;
    description?: ReactNode;
    /** Carte d'explication, visuellement en retrait par rapport aux cartes interactives. */
    infoCard?: boolean;
    /** Version d'Inertia qui a introduit la fonctionnalité, par exemple « v3.2 ». */
    badge?: string;
    headerAction?: ReactNode;
};

export function FeatureCard({ title, description, infoCard = false, badge, headerAction, className, children, ...props }: FeatureCardProps) {
    const heading = (
        <>
            <CardTitle className="flex items-center gap-2">
                {title}
                {badge && (
                    <span className="shrink-0 rounded bg-indigo-500/10 px-2 py-1 text-[10px] leading-none font-semibold text-indigo-500">
                        {badge}
                    </span>
                )}
            </CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
        </>
    );

    return (
        <Card className={cn(infoCard && 'info-card', className)} {...props}>
            <CardHeader>
                {headerAction ? (
                    <div className="flex items-center justify-between gap-2">
                        <div className="grid gap-1.5">{heading}</div>
                        {headerAction}
                    </div>
                ) : (
                    heading
                )}
            </CardHeader>
            <CardContent>{children}</CardContent>
        </Card>
    );
}
