import { ReactNode } from 'react';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import { SidebarInset } from '@/components/ui/sidebar';
import type { BreadcrumbItem } from '@/types';

type AppSidebarLayoutProps = {
    children: ReactNode;
    breadcrumbs: BreadcrumbItem[];
    subtitle?: string;
};

export default function AppSidebarLayout({ children, breadcrumbs, subtitle }: AppSidebarLayoutProps) {
    return (
        <AppShell>
            <AppSidebar />

            <SidebarInset>
                <AppSidebarHeader breadcrumbs={breadcrumbs} />
                {subtitle && (
                    <div
                        data-test="layout-subtitle"
                        className="border-b border-sidebar-border/70 bg-primary/5 px-6 py-2 text-sm text-primary md:px-4"
                    >
                        {subtitle}
                    </div>
                )}
                <div className="p-4">{children}</div>
            </SidebarInset>
        </AppShell>
    );
}
