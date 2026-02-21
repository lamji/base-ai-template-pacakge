"use client";

import React from 'react';
import { TanStackTable } from '../../../../packages/admin-ui-1/src/components/shared/TanStackTable';
import { ColumnDef } from '@tanstack/react-table';

export interface Activity {
    id: string;
    type: string;
    description: string;
    status: 'Completed' | 'In Progress' | 'Pending' | 'Canceled';
    time: string;
}

const columns: ColumnDef<Activity>[] = [
    {
        accessorKey: 'id',
        header: 'ID',
        cell: (info) => <span className="font-bold text-gray-900 tracking-tight">{info.getValue() as string}</span>,
    },
    {
        accessorKey: 'type',
        header: 'Type',
        cell: (info) => (
            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 border border-indigo-100/50">
                {info.getValue() as string}
            </span>
        ),
    },
    {
        accessorKey: 'description',
        header: 'Activity Details',
        cell: (info) => <span className="text-gray-500 font-medium">{info.getValue() as string}</span>,
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => {
            const status = info.getValue() as string;
            const colors = {
                'Completed': 'bg-emerald-50 text-emerald-600 border-emerald-100',
                'In Progress': 'bg-sky-50 text-sky-600 border-sky-100',
                'Pending': 'bg-amber-50 text-amber-600 border-amber-100',
                'Canceled': 'bg-rose-50 text-rose-600 border-rose-100',
            }[status] || 'bg-gray-50 text-gray-600 border-gray-100';
            return (
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${colors}`}>
                    {status}
                </span>
            );
        },
    },
    {
        accessorKey: 'time',
        header: 'Timeline',
        cell: (info) => <span className="text-gray-400 text-xs italic">{info.getValue() as string}</span>,
    },
];

const mockData: Activity[] = [
    { id: 'ACT-001', type: 'Delivery', description: 'Package delivered to Singapore Port', status: 'Completed', time: '2 hours ago' },
    { id: 'ACT-002', type: 'Dispatch', description: 'Vehicle V-22 dispatched to Warehouse 4', status: 'In Progress', time: '5 hours ago' },
    { id: 'ACT-003', type: 'System', description: 'Security audit completed successfully', status: 'Completed', time: 'Yesterday' },
    { id: 'ACT-004', type: 'Maintenance', description: 'Scheduled maintenance for Truck #09', status: 'Pending', time: 'In 2 days' },
    { id: 'ACT-005', type: 'Refund', description: 'Refund processed for SHP-992', status: 'Completed', time: '3 days ago' },
];

export const RecentActivityTable = () => {
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-800">Recent Activity</h2>
                <button className="text-indigo-600 text-sm font-bold hover:underline">View All</button>
            </div>
            <TanStackTable columns={columns} data={mockData} />
        </div>
    );
};
