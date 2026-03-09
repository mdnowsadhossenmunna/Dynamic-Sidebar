import { MenuItem } from '@/lib/types';

export const dummyMenuItems: MenuItem[] = [
    {
        id: '1',
        label: 'Dashboard',
        path: '/dashboard',
        icon: 'dashboard',
        order: 1,
    },
    {
        id: '2',
        label: 'Users',
        path: '/dashboard/users',
        icon: 'users',
        order: 2,
    },
    {
        id: '3',
        label: 'Analytics',
        path: '/dashboard/analytics',
        icon: 'analytics',
        order: 3,
    },
    {
        id: '4',
        label: 'Reports',
        path: '/dashboard/reports',
        icon: 'reports',
        order: 4,
    },
    {
        id: '5',
        label: 'Settings',
        path: '/dashboard/settings',
        icon: 'settings',
        order: 5,
    },
];

export const dummyDashboardData = {
    stats: [
        {
            label: 'Total Users',
            value: 1234,
            change: '+12%',
            trend: 'up' as const,
        },
        {
            label: 'Revenue',
            value: '$45,678',
            change: '+8%',
            trend: 'up' as const,
        },
        {
            label: 'Active Sessions',
            value: 789,
            change: '-3%',
            trend: 'down' as const,
        },
        {
            label: 'Conversion Rate',
            value: '3.2%',
            change: '+0.5%',
            trend: 'up' as const,
        },
    ],
    recentActivity: [
        {
            id: '1',
            user: 'John Doe',
            action: 'Created new account',
            timestamp: new Date().toISOString(),
        },
        {
            id: '2',
            user: 'Jane Smith',
            action: 'Updated profile',
            timestamp: new Date(Date.now() - 3600000).toISOString(),
        },
        {
            id: '3',
            user: 'Bob Johnson',
            action: 'Made a purchase',
            timestamp: new Date(Date.now() - 7200000).toISOString(),
        },
    ],
};

export const dummyUserData = {
    id: '1',
    name: 'Demo User',
    email: 'demo@example.com',
    role: 'admin',
    avatar: null,
};
