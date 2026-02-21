"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, LucideIcon } from 'lucide-react';
import { AppIdentity, NavigationGroup } from '../../config/admin-config';

interface SidebarProps {
    identity: AppIdentity;
    navigation: NavigationGroup[];
}

export const Sidebar = ({ identity, navigation }: SidebarProps) => {
    const pathname = usePathname();
    const [expandedMenus, setExpandedMenus] = React.useState<Record<string, boolean>>({
        'Logistics': true // Open by default
    });

    const toggleMenu = (title: string, e: React.MouseEvent) => {
        e.preventDefault();
        setExpandedMenus(prev => ({ ...prev, [title]: !prev[title] }));
    };

    return (<aside className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col fixed left-0 top-0 z-40 overflow-y-auto">
        {/* Brand Identity */}
        <div className="p-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <span className="font-bold text-xl">{identity.name[0]}</span>
            </div>
            <span className="font-bold text-xl text-gray-800 tracking-tight">
                {identity.name}
            </span>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 px-4 space-y-8 mt-4">
            {navigation.map((group, groupIdx) => (
                <div key={groupIdx} className="space-y-4">
                    <h3 className="px-2 text-xs font-semibold text-gray-400 uppercase tracking-widest">
                        {group.title}
                    </h3>
                    <div className="space-y-1">
                        {group.items.map((item, itemIdx) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.path || (item.subItems?.some(sub => pathname === sub.path));
                            const isExpanded = expandedMenus[item.label];

                            return (
                                <div key={itemIdx}>
                                    <Link
                                        href={item.hasSub || item.subItems ? '#' : item.path}
                                        onClick={(e) => {
                                            if (item.hasSub || item.subItems) {
                                                toggleMenu(item.label, e);
                                            }
                                        }}
                                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 group ${isActive
                                            ? 'bg-indigo-50 text-indigo-600 shadow-sm'
                                            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                            }`}
                                    >                                            <div className="flex items-center gap-3">
                                            <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                                            <span className="font-medium text-sm">{item.label}</span>
                                        </div>

                                        {item.badge && (
                                            <span className="px-2 py-0.5 bg-indigo-500 text-white text-[10px] font-bold rounded-full">
                                                {item.badge}
                                            </span>
                                        )}

                                        {(item.hasSub || item.subItems) && (
                                            <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                                        )}
                                    </Link>

                                    {/* Sub-items (Nested & Collapsible) */}
                                    {item.subItems && isExpanded && (
                                        <div className="mt-1 ml-4 pl-4 border-l border-gray-100 space-y-1 animate-in slide-in-from-top-2 duration-200">
                                            {item.subItems.map((sub, subIdx) => (
                                                <Link
                                                    key={subIdx}
                                                    href={sub.path}
                                                    className={`block px-3 py-2 text-sm rounded-lg transition-colors ${pathname === sub.path
                                                        ? 'text-indigo-600 font-medium'
                                                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                                                        }`}
                                                >
                                                    {sub.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </nav>

        {/* Footer / Logout Placeholder */}
        <div className="p-4 border-t border-gray-100">
            <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-gray-200" />
                <div className="flex-1">
                    <p className="text-xs font-bold text-gray-800">Patricia Peters</p>
                    <p className="text-[10px] text-gray-500">Logistics Manager</p>
                </div>
            </div>
        </div>
    </aside>
    );
};
