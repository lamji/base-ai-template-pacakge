"use client";

import React from 'react';
import { BarChart3, Users, Zap, Target, ArrowRight } from 'lucide-react';

export const AnalyticsOverview = () => {
    return (
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-800">Analytics Overview</h3>
                <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors">
                    <BarChart3 className="w-5 h-5 text-gray-400" />
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-indigo-600">
                        <Users className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Growth</span>
                    </div>
                    <p className="text-2xl font-black text-gray-900">+24%</p>
                    <p className="text-xs text-gray-400 font-medium leading-tight">Active users this month compared to last year.</p>
                </div>

                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-amber-500">
                        <Zap className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Efficiency</span>
                    </div>
                    <p className="text-2xl font-black text-gray-900">92%</p>
                    <p className="text-xs text-gray-400 font-medium leading-tight">System uptime and operational throughput.</p>
                </div>

                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-emerald-500">
                        <Target className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Target</span>
                    </div>
                    <p className="text-2xl font-black text-gray-900">$1.2M</p>
                    <p className="text-xs text-gray-400 font-medium leading-tight">Total revenue goal for Q1 2026 performance.</p>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between">
                <p className="text-xs text-blue-600 font-bold hover:underline cursor-pointer flex items-center gap-1 group">
                    Explore detailed report <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </p>
                <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                            <img
                                src={`https://images.unsplash.com/photo-${i === 1 ? '1535713875002-d1d0cf377fde' : i === 2 ? '1494790108377-be9c29b29330' : '1599566150163-29194dcaad36'}?w=100&h=100&fit=crop`}
                                alt="Member"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ))}
                    <div className="w-6 h-6 rounded-full border-2 border-white bg-indigo-50 flex items-center justify-center text-[8px] font-black text-indigo-600">
                        +8
                    </div>
                </div>
            </div>
        </div>
    );
};
