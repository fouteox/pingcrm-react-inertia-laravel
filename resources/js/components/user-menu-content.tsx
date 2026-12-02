import { Link, router } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { UserInfo } from '@/components/user-info';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import type { UserResource } from '@/types/resources';
import { logout } from '@/wayfinder/routes';

interface UserMenuContentProps {
    user: UserResource;
}

export function UserMenuContent({ user }: UserMenuContentProps) {
    const { t } = useTranslation();
    const cleanup = useMobileNavigation();

    const handleLogout = () => {
        cleanup();
        router.flushAll();
    };

    return (
        <>
            <DropdownMenuGroup>
                <DropdownMenuLabel className="p-0 font-normal">
                    <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                        <UserInfo user={user} showEmail={true} />
                    </div>
                </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem nativeButton render={<Link className="block w-full" href={logout()} as="button" onClick={handleLogout} />}>
                <LogOut className="mr-2" />
                {t('Logout')}
            </DropdownMenuItem>
        </>
    );
}
