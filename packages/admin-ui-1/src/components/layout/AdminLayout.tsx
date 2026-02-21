"use client";

import React from 'react';
import { Sidebar } from './Sidebar';
import { Header, UserProfile } from './Header';
import { AppIdentity, NavigationGroup, DropdownMenuItem } from '../../config/admin-config';

interface AdminLayoutProps {
    children: React.ReactNode;
    identity: AppIdentity;
    navigation: NavigationGroup[];
    user: UserProfile;
    // Header Actions & State
    searchPlaceholder?: string;
    onSearch?: (term: string) => void;
    onThemeToggle?: (mode: 'light' | 'dark') => void;
    isDarkMode?: boolean;
    notifications?: DropdownMenuItem[];
    messages?: DropdownMenuItem[];
    settings?: DropdownMenuItem[];
    // Visibility Toggles
    showNotifications?: boolean;
    showMessages?: boolean;
    showSettings?: boolean;
    showThemeToggle?: boolean;
    showFooter?: boolean;
}

export const AdminLayout = ({
    children,
    identity,
    navigation,
    user,
    searchPlaceholder,
    onSearch,
    onThemeToggle,
    isDarkMode,
    notifications,
    messages,
    settings,
    showNotifications = true,
    showMessages = true,
    showSettings = true,
    showThemeToggle = true,
    showFooter = true
}: AdminLayoutProps) => {
    return (
        <div className="min-h-screen bg-[#f8fafc] flex text-slate-800">
            <Sidebar identity={identity} navigation={navigation} />

            <main className="flex-1 ml-64 flex flex-col min-h-screen bg-slate-50">
                <Header
                    user={user}
                    searchPlaceholder={searchPlaceholder}
                    onSearch={onSearch}
                    onThemeToggle={onThemeToggle}
                    isDarkMode={isDarkMode}
                    notifications={notifications}
                    messages={messages}
                    settings={settings}
                    showNotifications={showNotifications}
                    showMessages={showMessages}
                    showSettings={showSettings}
                    showThemeToggle={showThemeToggle}
                />

                {/* Main Content Area with Glassmorphism Transitions */}
                <section className="p-8 flex-1 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="max-w-[1400px] mx-auto">
                        {children}
                    </div>
                </section>

                {/* Footer info (Optional) */}
                {showFooter && (
                    <footer className="p-8 pt-0 border-none text-center text-gray-400 text-[10px] tracking-widest uppercase">
                        {identity.copyright} {identity.footerText && `• ${identity.footerText}`}
                    </footer>
                )}
            </main>
        </div>
    );
};
