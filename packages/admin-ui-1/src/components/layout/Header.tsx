"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Mail, Settings, Moon, Sun } from 'lucide-react';
import { DropdownMenuItem } from '../../config/admin-config';

export interface UserProfile {
    name: string;
    role: string;
    avatar: string;
    status: 'Online' | 'Offline' | 'Busy';
}

interface HeaderProps {
    user: UserProfile;
    searchPlaceholder?: string;
    onSearch?: (term: string) => void;
    onThemeToggle?: (mode: 'light' | 'dark') => void;
    isDarkMode?: boolean;
    notifications?: DropdownMenuItem[];
    messages?: DropdownMenuItem[];
    settings?: DropdownMenuItem[];
    showNotifications?: boolean;
    showMessages?: boolean;
    showSettings?: boolean;
    showThemeToggle?: boolean;
}

export const Header = ({
    user,
    searchPlaceholder = "Search here...",
    onSearch,
    onThemeToggle,
    isDarkMode = false,
    notifications = [],
    messages = [],
    settings = [],
    showNotifications = true,
    showMessages = true,
    showSettings = true,
    showThemeToggle = true
}: HeaderProps) => {
    const [openMenu, setOpenMenu] = useState<'notifications' | 'messages' | 'settings' | null>(null);
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
                setOpenMenu(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleMenu = (menu: 'notifications' | 'messages' | 'settings') => {
        setOpenMenu(openMenu === menu ? null : menu);
    };

    return (
        <header className="h-20 bg-white border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 z-30">
            {/* Search Bar */}
            <div className="flex-1 max-w-lg">
                <div className="relative group">
                    <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                    <input
                        type="text"
                        placeholder={searchPlaceholder}
                        onChange={(e) => onSearch?.(e.target.value)}
                        className="w-full bg-gray-50 border-none rounded-xl py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
                    />
                </div>
            </div>

            {/* Actions */}
            <div ref={headerRef} className="flex items-center gap-6">
                {/* Theme Toggle */}
                {showThemeToggle && (
                    <div className="flex items-center gap-2 p-1 bg-gray-50 rounded-full border border-gray-100">
                        <button
                            onClick={() => onThemeToggle?.('light')}
                            className={`p-1.5 rounded-full transition-colors ${!isDarkMode ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400'}`}
                        >
                            <Sun className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => onThemeToggle?.('dark')}
                            className={`p-1.5 rounded-full transition-colors ${isDarkMode ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-400'}`}
                        >
                            <Moon className="w-4 h-4" />
                        </button>
                    </div>
                )}

                {/* Action Icons */}
                <div className="flex items-center gap-2">
                    {showNotifications && (
                        <div className="relative">
                            <button
                                onClick={() => toggleMenu('notifications')}
                                className={`p-2.5 rounded-xl transition-colors relative ${openMenu === 'notifications' ? 'bg-gray-50 text-indigo-600' : 'text-gray-500 hover:bg-gray-50'}`}
                            >
                                <Bell className="w-5 h-5" />
                                {notifications.length > 0 && (
                                    <span className="w-2 h-2 bg-indigo-600 border-2 border-white rounded-full absolute top-2 right-2.5" />
                                )}
                            </button>
                            {openMenu === 'notifications' && notifications.length > 0 && (
                                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                                    <div className="px-4 py-2 border-b border-gray-50 mb-2">
                                        <h3 className="text-sm font-bold text-gray-800">Notifications</h3>
                                    </div>
                                    {notifications.map((item, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => { item.onClick?.(); setOpenMenu(null); }}
                                            className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors flex items-start gap-3 relative"
                                        >
                                            {item.icon && (
                                                <div className={`mt-0.5 p-1.5 rounded-lg ${item.unread ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-50 text-gray-400'}`}>
                                                    <item.icon className="w-4 h-4" />
                                                </div>
                                            )}
                                            <div className="flex-1 min-w-0 pr-4">
                                                <p className={`text-sm tracking-tight truncate ${item.unread ? 'font-bold text-gray-900' : 'font-medium text-gray-600'}`}>
                                                    {item.label}
                                                </p>
                                                {item.description && (
                                                    <p className="text-xs text-gray-500 truncate mt-0.5">
                                                        {item.description}
                                                    </p>
                                                )}
                                            </div>
                                            {item.unread && (
                                                <span className="w-2 h-2 bg-indigo-600 rounded-full absolute right-4 top-1/2 -translate-y-1/2" />
                                            )}
                                            {item.badge && !item.unread && (
                                                <span className={`text-[10px] px-2 py-0.5 font-bold rounded-full absolute right-4 top-1/2 -translate-y-1/2 ${item.color || 'bg-indigo-50 text-indigo-600'}`}>
                                                    {item.badge}
                                                </span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                    {showMessages && (
                        <div className="relative">
                            <button
                                onClick={() => toggleMenu('messages')}
                                className={`p-2.5 rounded-xl transition-colors ${openMenu === 'messages' ? 'bg-gray-50 text-indigo-600' : 'text-gray-500 hover:bg-gray-50'}`}
                            >
                                <Mail className="w-5 h-5" />
                            </button>
                            {openMenu === 'messages' && messages.length > 0 && (
                                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                                    <div className="px-4 py-2 border-b border-gray-50 mb-2">
                                        <h3 className="text-sm font-bold text-gray-800">Messages</h3>
                                    </div>
                                    {messages.map((item, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => { item.onClick?.(); setOpenMenu(null); }}
                                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-3"
                                        >
                                            {item.icon && <item.icon className="w-4 h-4 text-gray-400" />}
                                            <span className="flex-1">{item.label}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* User Profile */}
                <div className="flex items-center gap-3 pl-6 border-l border-gray-100">
                    <div className="text-right">
                        <p className="text-sm font-bold text-gray-800 leading-none">{user.name}</p>
                        <p className="text-[10px] text-green-500 font-medium mt-1">● {user.status}</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md cursor-pointer">
                        <img
                            src={user.avatar}
                            alt="Avatar"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    {showSettings && (
                        <div className="relative">
                            <button
                                onClick={() => toggleMenu('settings')}
                                className={`p-2 rounded-lg transition-colors ${openMenu === 'settings' ? 'bg-gray-50 text-indigo-600' : 'text-gray-400 hover:bg-gray-50'}`}
                            >
                                <Settings className="w-4 h-4" />
                            </button>

                            {openMenu === 'settings' && settings.length > 0 && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                                    {settings.map((item, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => {
                                                item.onClick?.();
                                                setOpenMenu(null);
                                            }}
                                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-3"
                                        >
                                            {item.icon && <item.icon className="w-4 h-4 text-gray-400" />}
                                            <span className="flex-1">{item.label}</span>
                                            {item.badge && (
                                                <span className={`text-[10px] px-2 py-0.5 font-bold rounded-full ${item.color || 'bg-indigo-50 text-indigo-600'}`}>
                                                    {item.badge}
                                                </span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};
