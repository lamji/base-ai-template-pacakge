"use client";

import { DashboardView, RowActions } from '../../../packages/admin-ui-1/src/index';
import { AnalyticsOverview } from '../components/dashboard/AnalyticsOverview';
import { adminConfig } from '../config/admin-config';
import { ColumnDef } from '@tanstack/react-table';
import { Download, Eye, Edit } from 'lucide-react';

export default function DashboardPage() {
    const navItem = adminConfig.navigation
        .flatMap(group => group.items)
        .find(item => item.path === '/admin-1/dashboard');

    return (
        <DashboardView
            title="Performance Metrics"
            subtitle="Annual top performers and growth analytics"
            actions={adminConfig.dashboard.actions}
            kpis={adminConfig.dashboard.kpis}
            charts={adminConfig.dashboard.charts}
            showKpis={adminConfig.dashboard.showKpis}
            showCharts={adminConfig.dashboard.showCharts}
            yearlyOrderRate={adminConfig.dashboard.yearlyOrderRate}
            isDefaultTable={navItem?.isDefaultTable || false}
            tableTitle="Top Performers of the Year"
            tableActions={
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100">
                    <Download className="w-3.5 h-3.5" />
                    Export CSV
                </button>
            }
            tableColumns={adminConfig.dashboard.topPerformersColumns || []}
            tableData={adminConfig.dashboard.topPerformersData || []}
            onViewRow={(row) => alert(`Viewing ${row.member.name}`)}
            onUpdateRow={(row) => alert(`Editing ${row.member.name}`)}
            topWidgets={[
                {
                    title: 'Analytics Overview',
                    component: <AnalyticsOverview />,
                    grid: 12
                }
            ]}
            dashboardWidgets={[]}
        />
    );
}
