"use client";

import React from 'react';
import { TrendingUp, ShoppingBag, CreditCard, ArrowUpRight } from 'lucide-react';

export const SalesSummary = () => {
    return (
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm h-full flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg text-xs font-black">
                        +12.5% <ArrowUpRight className="w-3 h-3" />
                    </span>
                </div>

                <h2 className="text-xl font-bold text-gray-800 mb-1">Sales Summary</h2>
                <p className="text-gray-400 text-sm font-medium mb-6">Monthly revenue overview</p>

                <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100/50">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-xl shadow-sm">
                                <ShoppingBag className="w-4 h-4 text-gray-400" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Total Orders</p>
                                <p className="text-sm font-bold text-gray-800">1,284</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100/50">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-xl shadow-sm">
                                <CreditCard className="w-4 h-4 text-gray-400" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Revenue</p>
                                <p className="text-sm font-bold text-gray-800">$42,890.00</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <button className="w-full py-3 mt-6 bg-gray-900 text-white rounded-2xl text-sm font-bold hover:bg-gray-800 transition-all shadow-lg shadow-gray-200">
                View Reports
            </button>
        </div>
    );
};
