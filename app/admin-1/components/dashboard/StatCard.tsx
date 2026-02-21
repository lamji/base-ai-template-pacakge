"use client";

import React from 'react';
import { TrendingUp, TrendingDown, MoreVertical } from 'lucide-react';

interface StatCardProps {
    label: string;
    value: string;
    change: string;
    trend: 'up' | 'down';
    color: string;
}

export const StatCard = ({ label, value, change, trend, color }: StatCardProps) => {
    const isUp = trend === 'up';

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm font-medium text-gray-400 mb-1">{label}</p>
                    <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">From last month</p>
                </div>

                <button className="text-gray-300 hover:text-gray-600 p-1">
                    <MoreVertical className="w-4 h-4" />
                </button>
            </div>

            {/* Mini Trend Chart & Change Badge */}
            <div className="mt-4 flex items-end justify-between">
                <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-gray-50 border border-gray-100">
                    {isUp ? (
                        <TrendingUp className="w-3 h-3 text-emerald-500" />
                    ) : (
                        <TrendingDown className="w-3 h-3 text-rose-500" />
                    )}
                    <span className={`text-xs font-bold ${isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {change}
                    </span>
                </div>

                {/* CSS-based Sparkline Placeholder for specific OrbitNest look */}
                <div className="flex items-end gap-0.5 h-8">
                    {[40, 70, 45, 90, 65, 80].map((h, i) => (
                        <div
                            key={i}
                            style={{ height: `${h}%` }}
                            className={`w-1 rounded-full ${isUp ? 'bg-emerald-400/20' : 'bg-rose-400/20'} group-hover:opacity-100 transition-opacity`}
                        />
                    ))}
                </div>
            </div>

            {/* Subtle bottom accent */}
            <div className={`absolute bottom-0 left-0 w-full h-1 opacity-20 ${color === 'green' ? 'bg-emerald-500' :
                    color === 'red' ? 'bg-rose-500' :
                        color === 'blue' ? 'bg-indigo-500' : 'bg-gray-500'
                }`} />
        </div>
    );
};
