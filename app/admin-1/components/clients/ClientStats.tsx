"use client";

import React from 'react';
import { Users, UserCheck, UserMinus, UserPlus } from 'lucide-react';

interface ClientStatsProps {
    stats: {
        active: number;
        inactive: number;
        leads: number;
        total: number;
    }
}

export const ClientStats: React.FC<ClientStatsProps> = ({ stats }) => {
    const cards = [
        { label: 'Total Clients', value: stats.total, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        { label: 'Active', value: stats.active, icon: UserCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: 'Inactive', value: stats.inactive, icon: UserMinus, color: 'text-rose-600', bg: 'bg-rose-50' },
        { label: 'New Leads', value: stats.leads, icon: UserPlus, color: 'text-amber-600', bg: 'bg-amber-50' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card) => (
                <div key={card.label} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-2xl ${card.bg}`}>
                            <card.icon className={`w-6 h-6 ${card.color}`} />
                        </div>
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">{card.label}</p>
                            <h3 className="text-2xl font-black text-gray-800 leading-tight">{card.value.toLocaleString()}</h3>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
