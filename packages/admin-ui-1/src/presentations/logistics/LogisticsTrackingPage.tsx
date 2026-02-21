"use client";

import React from 'react';
import { TanStackTable } from '../../components/shared/TanStackTable';
import { ColumnDef } from '@tanstack/react-table';
import { MapPin, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';

export interface Shipment {
    id: string;
    client: string;
    destination: string;
    status: string;
    ETA: string;
    priority: string;
}

interface LogisticsTrackingPageProps {
    shipments: Shipment[];
}

export const LogisticsTrackingPage = ({ shipments }: LogisticsTrackingPageProps) => {
    const data = shipments;

    const columns: ColumnDef<Shipment>[] = [
        {
            accessorKey: 'id',
            header: 'Shipment ID',
            cell: info => <span className="font-bold text-indigo-600">{info.getValue() as string}</span>
        },
        {
            accessorKey: 'client',
            header: 'Client',
        },
        {
            accessorKey: 'destination',
            header: 'Destination',
            cell: info => (
                <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    <span>{info.getValue() as string}</span>
                </div>
            )
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: info => {
                const val = info.getValue() as string;
                const colors: Record<string, string> = {
                    'In Transit': 'bg-blue-50 text-blue-600',
                    'Delivered': 'bg-emerald-50 text-emerald-600',
                    'Delayed': 'bg-rose-50 text-rose-600',
                };
                const icons: Record<string, React.ReactNode> = {
                    'In Transit': <Clock className="w-3 h-3" />,
                    'Delivered': <CheckCircle2 className="w-3 h-3" />,
                    'Delayed': <AlertTriangle className="w-3 h-3" />,
                };
                return (
                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold w-fit ${colors[val] || 'bg-gray-100'}`}>
                        {icons[val]}
                        {val}
                    </div>
                );
            }
        },
        {
            accessorKey: 'ETA',
            header: 'Est. Arrival',
        },
        {
            accessorKey: 'priority',
            header: 'Priority',
            cell: info => {
                const val = info.getValue() as string;
                const colors: Record<string, string> = {
                    'High': 'text-orange-500',
                    'Critical': 'text-rose-600 font-black',
                    'Medium': 'text-gray-600',
                    'Low': 'text-gray-400',
                };
                return <span className={`text-xs font-bold uppercase tracking-widest ${colors[val]}`}>{val}</span>
            }
        }
    ];

    return (
        <div className="space-y-8 pb-12">
            <div>
                <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Shipment Tracking</h1>
                <p className="text-gray-400 mt-1">Live overview of all active and historical freight movements.</p>
            </div>

            <div className="animate-in fade-in zoom-in-95 duration-500">
                <TanStackTable data={data} columns={columns} />
            </div>
        </div>
    );
};
