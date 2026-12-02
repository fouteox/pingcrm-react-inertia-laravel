import { type ReactNode } from 'react';
import { ReverbNotificationListener } from '@/components/reverb-notification-listener';
import { ReverbExampleNotificationProvider } from '@/contexts/reverb-context';
import AppLayoutTemplate from '@/layouts/app-sidebar-layout';
import { type BreadcrumbItem } from '@/types';

interface AppLayoutProps {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
    /** Bandeau sous le fil d'Ariane, qu'une page pose avec setLayoutProps(). */
    subtitle?: string;
}

export default function AppLayout({ children, breadcrumbs = [], subtitle = '' }: AppLayoutProps) {
    return (
        <AppLayoutTemplate breadcrumbs={breadcrumbs} subtitle={subtitle}>
            <ReverbExampleNotificationProvider>
                {children}
                <ReverbNotificationListener />
            </ReverbExampleNotificationProvider>
        </AppLayoutTemplate>
    );
}
