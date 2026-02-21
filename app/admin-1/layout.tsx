"use client";

import React from 'react';
import { AdminLayout } from './components/layout/AdminLayout';
import { adminConfig } from './config/admin-config';

export default function RootAdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AdminLayout
            identity={adminConfig.identity}
            navigation={adminConfig.navigation}
            user={adminConfig.mockUser}
            searchPlaceholder="Search shipments, clients..."
            onSearch={(term: string) => console.log('SDK Search Context:', term)}
            onThemeToggle={(mode: 'light' | 'dark') => alert(`Switching to ${mode} mode`)}
            showNotifications={adminConfig.header.showNotifications}
            showMessages={adminConfig.header.showMessages}
            showSettings={adminConfig.header.showSettings}
            showThemeToggle={adminConfig.header.showThemeToggle}
            notifications={adminConfig.header.notifications}
            messages={adminConfig.header.messages}
            settings={adminConfig.header.settings}
        >
            {children}
        </AdminLayout>
    );
}
