import HomeIcon from '@/assets/icons/sidebar-home.svg?react';
import CubeIcon from '@/assets/icons/sidebar-cube.svg?react';
import BellIcon from '@/assets/icons/sidebar-bell.svg?react';
import PersonIcon from '@/assets/icons/user-add.svg?react';

export interface MenuItem {
    id: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    labelKey: string;
    url: string;
}

export const SIDEBAR_MENU_ITEMS: MenuItem[] = [
    {
        id: 'home',
        icon: HomeIcon,
        labelKey: 'sidebar.home',
        url: '/'
    },
    {
        id: 'workspace',
        icon: CubeIcon,
        labelKey: 'sidebar.workspace',
        url: '/workspace'
    },
    {
        id: 'board-management',
        icon: BellIcon,
        labelKey: 'sidebar.boardManagement',
        url: '/board-management'
    },
    {
        id: 'users-management',
        icon: PersonIcon,
        labelKey: 'sidebar.boardManagement',
        url: '/user-management'
    },
];

export const SIDEBAR_AVATAR_FALLBACK = 'sidebar.avatarFallback';
