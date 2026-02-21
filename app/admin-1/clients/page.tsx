"use client";

import React from 'react';
import { DashboardView, RowActions } from '../../../packages/admin-ui-1/src/index';
import { adminConfig } from '../config/admin-config';
import { ColumnDef } from '@tanstack/react-table';
import { ClientStats } from '../components/clients/ClientStats';

export default function ClientsPage() {
    // Determine isDefaultTable from nav config
    const navItem = adminConfig.navigation
        .flatMap(group => group.items)
        .find(item => item.path === '/admin-1/clients');

    const columns: ColumnDef<any>[] = [
        ...(adminConfig.dashboard.clientsColumns || []),
        {
            id: 'actions',
            header: 'Actions',
            cell: (info) => (
                <RowActions
                    onView={() => alert(`Viewing client: ${info.row.original.name}`)}
                    onUpdate={() => alert(`Updating client: ${info.row.original.name}`)}
                    onDelete={() => alert(`Deleting client: ${info.row.original.name}`)}
                />
            ),
        }
    ];

    return (
        <DashboardView
            title="Client Management"
            subtitle="View and manage your global client base"
            isDefaultTable={navItem?.isDefaultTable || false}
            tableTitle="Active Clients"
            tableColumns={columns}
            tableData={adminConfig.dashboard.clientsData || []}
            topWidgets={[
                {
                    title: 'Client Overview',
                    component: <ClientStats stats={adminConfig.dashboard.clientStats || { total: 0, active: 0, inactive: 0, leads: 0 }} />,
                    grid: 12
                }
            ]}
        />
    );
}
