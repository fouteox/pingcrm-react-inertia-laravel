import { usePage } from '@inertiajs/react';
import { AlertTriangle, ChevronRight, Database, FormInput, Layers, Navigation, Radio, Save, Wifi, Zap, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MobileAwareLink } from '@/components/mobile-aware-link';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import * as dataLoading from '@/wayfinder/routes/features/data-loading';
import * as errors from '@/wayfinder/routes/features/errors';
import * as events from '@/wayfinder/routes/features/events';
import * as forms from '@/wayfinder/routes/features/forms';
import * as http from '@/wayfinder/routes/features/http';
import * as layouts from '@/wayfinder/routes/features/layouts';
import * as navigation from '@/wayfinder/routes/features/navigation';
import * as prefetching from '@/wayfinder/routes/features/prefetching';
import * as state from '@/wayfinder/routes/features/state';

type FeatureItem = {
    title: string;
    href: string;
    /** Version d'Inertia qui a introduit la fonctionnalité. */
    badge?: string;
};

type FeatureGroup = {
    title: string;
    icon: LucideIcon;
    items: FeatureItem[];
};

/**
 * Pages d'exemple reprises de la démo officielle Inertia v3, dans l'ordre et
 * avec les libellés de sa barre latérale.
 */
function featureGroups(queryMethod: boolean): FeatureGroup[] {
    return [
        {
            title: 'Forms',
            icon: FormInput,
            items: [
                { title: 'useForm', href: forms.useForm.url() },
                { title: 'Form Component', href: forms.formComponent.url() },
                { title: 'File Uploads', href: forms.fileUploads.url() },
                { title: 'Validation', href: forms.validation.url() },
                { title: 'Precognition', href: forms.precognition.url() },
                { title: 'Optimistic Updates', href: forms.optimisticUpdates.url(), badge: 'v3' },
                { title: 'useFormContext', href: forms.useFormContext.url() },
                { title: 'Dotted Keys', href: forms.dottedKeys.url() },
                { title: 'Wayfinder', href: forms.wayfinder.url() },
            ],
        },
        {
            title: 'Navigation',
            icon: Navigation,
            items: [
                { title: 'Links & Methods', href: navigation.links.url() },
                { title: 'Preserve State', href: navigation.preserveState.url() },
                { title: 'Preserve Scroll', href: navigation.preserveScroll.url() },
                { title: 'View Transitions', href: navigation.viewTransitions.url() },
                { title: 'History Management', href: navigation.historyManagement.url() },
                { title: 'Async Requests', href: navigation.asyncRequests.url() },
                { title: 'Client-Side Visits', href: navigation.manualVisits.url() },
                { title: 'Redirects', href: navigation.redirects.url() },
                { title: 'Scroll Management', href: navigation.scrollManagement.url() },
                { title: 'Instant Visits', href: navigation.instantVisits.url(), badge: 'v3' },
                { title: 'URL Fragments', href: navigation.urlFragments.url(), badge: 'v3' },
                ...(queryMethod ? [{ title: 'QUERY Visits', href: navigation.queryVisits.url(), badge: 'v3.10' }] : []),
            ],
        },
        {
            title: 'Data Loading',
            icon: Database,
            items: [
                { title: 'Deferred Props', href: dataLoading.deferredProps.url() },
                { title: 'Partial Reloads', href: dataLoading.partialReloads.url() },
                { title: 'Infinite Scroll', href: dataLoading.infiniteScroll.url() },
                { title: 'When Visible', href: dataLoading.whenVisible.url() },
                { title: 'Polling', href: dataLoading.polling.url() },
                { title: 'Prop Merging', href: dataLoading.propMerging.url() },
                { title: 'Once Props', href: dataLoading.onceProps.url() },
                { title: 'Optional Props', href: dataLoading.optionalProps.url() },
                { title: 'Big Integers', href: dataLoading.bigIntegers.url(), badge: 'v3.8' },
                { title: 'Live Props', href: dataLoading.liveProps.url(), badge: 'v3.11' },
            ],
        },
        {
            title: 'Prefetching',
            icon: Zap,
            items: [
                { title: 'Link Prefetch', href: prefetching.linkPrefetch.url() },
                { title: 'Stale While Revalidate', href: prefetching.staleWhileRevalidate.url() },
                { title: 'Manual Prefetch', href: prefetching.manualPrefetch.url() },
                { title: 'Cache Management', href: prefetching.cacheManagement.url() },
            ],
        },
        {
            title: 'State Management',
            icon: Save,
            items: [
                { title: 'Remember', href: state.remember.url() },
                { title: 'Flash Data', href: state.flashData.url() },
                { title: 'Shared Props', href: state.sharedProps.url() },
            ],
        },
        {
            title: 'Layouts & Head',
            icon: Layers,
            items: [
                { title: 'Persistent Layouts', href: layouts.persistentLayouts.url() },
                { title: 'Nested Layouts', href: layouts.nestedLayouts.url() },
                { title: 'Head Component', href: layouts.head.url() },
                { title: 'Layout Props', href: layouts.layoutProps.url(), badge: 'v3' },
            ],
        },
        {
            title: 'Events & Lifecycle',
            icon: Radio,
            items: [
                { title: 'Global Events', href: events.globalEvents.url() },
                { title: 'Inertia.once', href: events.onceEvents.url(), badge: 'v3.2' },
                { title: 'Visit Callbacks', href: events.visitCallbacks.url() },
                { title: 'Progress Bar', href: events.progress.url() },
                { title: 'Location Event', href: events.locationEvent.url(), badge: 'v3.6' },
            ],
        },
        {
            title: 'Error Handling',
            icon: AlertTriangle,
            items: [
                { title: 'HTTP Exceptions', href: errors.httpExceptions.url(), badge: 'v3' },
                { title: 'Network Errors', href: errors.networkErrors.url(), badge: 'v3' },
            ],
        },
        {
            title: 'HTTP',
            icon: Wifi,
            items: [{ title: 'useHttp', href: http.useHttp.url(), badge: 'v3' }],
        },
    ];
}

export function NavFeatures() {
    const { t } = useTranslation();
    const page = usePage();
    const currentPath = page.url.split(/[?#]/, 1)[0];
    const isCurrent = (href: string) => currentPath === href || currentPath.startsWith(`${href}/`);

    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>{t('Kitchen Sink')}</SidebarGroupLabel>
            <SidebarMenu>
                {featureGroups(page.props.queryMethod).map((group) => (
                    <SidebarMenuItem key={group.title}>
                        <Collapsible defaultOpen={group.items.some((item) => isCurrent(item.href))}>
                            <CollapsibleTrigger render={<SidebarMenuButton tooltip={{ children: t(group.title) }} className="group/trigger" />}>
                                <group.icon />
                                <span className="truncate">{t(group.title)}</span>
                                <ChevronRight className="ml-auto transition-transform duration-200 group-data-panel-open/trigger:rotate-90" />
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <SidebarMenuSub>
                                    {group.items.map((item) => (
                                        <SidebarMenuSubItem key={item.href}>
                                            <SidebarMenuSubButton
                                                isActive={isCurrent(item.href)}
                                                render={<MobileAwareLink href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined} />}
                                            >
                                                <span className="truncate">{t(item.title)}</span>
                                                {item.badge && (
                                                    <span className="ml-auto shrink-0 rounded bg-indigo-500/10 px-1 py-0.5 text-[9px] leading-none font-semibold text-indigo-500">
                                                        {item.badge}
                                                    </span>
                                                )}
                                            </SidebarMenuSubButton>
                                        </SidebarMenuSubItem>
                                    ))}
                                </SidebarMenuSub>
                            </CollapsibleContent>
                        </Collapsible>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarGroup>
    );
}
