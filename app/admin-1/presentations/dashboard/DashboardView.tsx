import React from 'react';
import { KPI, HeaderAction, DashboardChart, DashboardWidget } from '../../config/admin-config';
import { StatCard } from '../../components/dashboard/StatCard';
import { TanStackTable } from '../../../../packages/admin-ui-1/src/components/shared/TanStackTable';
import {
    ResponsiveContainer,
    LineChart,
    Line,
    BarChart,
    Bar,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from 'recharts';

interface DashboardViewProps {
    title?: string;
    subtitle?: string;
    kpis?: KPI[];
    actions?: HeaderAction[];
    charts?: DashboardChart[];
    dashboardWidgets?: DashboardWidget[];
    isDefaultTable?: boolean;
    tableColumns?: any[];
    tableData?: any[];
    tableTitle?: string;
    tableActions?: React.ReactNode;
    onViewRow?: (row: any) => void;
    onUpdateRow?: (row: any) => void;
    topWidgets?: DashboardWidget[];
    yearlyOrderRate?: Record<string, string | number>[];
    chartsSlot?: React.ReactNode;
    extraSlot?: React.ReactNode;
    showKpis?: boolean;
    showCharts?: boolean;
}

export const DashboardView = ({
    title = "Dashboard Overview",
    subtitle,
    kpis = [],
    actions = [],
    charts = [],
    dashboardWidgets = [],
    isDefaultTable = false,
    tableColumns = [],
    tableData = [],
    tableTitle,
    tableActions,
    onViewRow,
    onUpdateRow,
    topWidgets = [],
    yearlyOrderRate = [],
    chartsSlot,
    extraSlot,
    showKpis = true,
    showCharts = true
}: DashboardViewProps) => {

    const renderChart = (chart: DashboardChart) => {
        const ChartComponent = {
            line: LineChart,
            bar: BarChart,
            area: AreaChart,
            pie: () => <div className="flex items-center justify-center h-full text-gray-400">Pie chart pending</div>
        }[chart.type] || LineChart;

        const DataComponent = {
            line: Line,
            bar: Bar,
            area: Area,
            pie: () => null
        }[chart.type] || Line;

        const gridMap: Record<number, string> = {
            1: 'lg:col-span-1',
            2: 'lg:col-span-2',
            3: 'lg:col-span-3',
            4: 'lg:col-span-4',
            5: 'lg:col-span-5',
            6: 'lg:col-span-6',
            7: 'lg:col-span-7',
            8: 'lg:col-span-8',
            9: 'lg:col-span-9',
            10: 'lg:col-span-10',
            11: 'lg:col-span-11',
            12: 'lg:col-span-12',
        };

        return (
            <div key={chart.title} className={`bg-white p-6 rounded-3xl border border-gray-100 shadow-sm col-span-12 ${gridMap[chart.grid || 12]}`}>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-gray-800">{chart.title}</h3>
                </div>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        {/* @ts-ignore */}
                        <ChartComponent data={chart.data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                            <XAxis
                                dataKey={chart.categoryKey}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9ca3af', fontSize: 12 }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9ca3af', fontSize: 12 }}
                            />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            />
                            {/* @ts-ignore */}
                            <DataComponent
                                type="monotone"
                                dataKey={chart.dataKey}
                                stroke={chart.color || '#6366f1'}
                                fill={chart.type === 'area' ? `${chart.color || '#6366f1'}20` : chart.color || '#6366f1'}
                                strokeWidth={3}
                                radius={chart.type === 'bar' ? [4, 4, 0, 0] : 0}
                            />
                        </ChartComponent>
                    </ResponsiveContainer>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-8 pb-12">
            {/* Header Info */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 tracking-tight">{title}</h1>
                    {subtitle && <p className="text-gray-400 mt-1">{subtitle}</p>}
                </div>
                <div className="flex gap-3">
                    {actions.map((action, idx) => !action.hidden && (
                        <button
                            key={idx}
                            onClick={action.onClick}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-sm ${action.variant === 'primary'
                                ? 'bg-indigo-600 text-white shadow-indigo-200 hover:bg-indigo-700'
                                : 'bg-white border border-gray-100 text-gray-600 hover:shadow-md'
                                }`}
                        >
                            <div className="flex items-center gap-2">
                                {action.icon && <action.icon className="w-4 h-4" />}
                                {action.label}
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* KPI Grid */}
            {!isDefaultTable && showKpis && kpis.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {kpis.map((stat) => (
                        <StatCard
                            key={stat.id}
                            label={stat.label}
                            value={stat.value}
                            change={stat.change}
                            trend={stat.trend as 'up' | 'down'}
                            color={stat.color}
                        />
                    ))}
                </div>
            )}

            {/* Charts Section */}
            {!isDefaultTable && showCharts && (
                <div className="grid grid-cols-12 gap-8">
                    {chartsSlot ? (
                        <div className="col-span-12">{chartsSlot}</div>
                    ) : (
                        <>
                            {charts.length > 0 ? (
                                charts.map(renderChart)
                            ) : (
                                <>
                                    {/* Fallback Legacy Charts */}
                                    <div className="col-span-12 lg:col-span-8 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                                        <div className="flex justify-between items-center mb-8">
                                            <h3 className="text-lg font-bold text-gray-800">Yearly Order Rate</h3>
                                        </div>
                                        <div className="h-[350px] w-full flex items-center justify-center text-gray-300 border-2 border-dashed border-gray-50 rounded-2xl">
                                            <p className="text-sm">Config charts in admin-config.ts</p>
                                        </div>
                                    </div>
                                    <div className="col-span-12 lg:col-span-4 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-gray-300 border-2 border-dashed border-gray-50">
                                        <p className="text-sm text-center">Charts will appear here</p>
                                    </div>
                                </>
                            )}
                        </>
                    )}
                </div>
            )}

            {/* Widgets Section */}
            {topWidgets.length > 0 && (
                <div className="grid grid-cols-12 gap-8 mb-8">
                    {topWidgets.map((widget, idx) => {
                        const gridMap: Record<number, string> = {
                            1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4',
                            5: 'lg:col-span-5', 6: 'lg:col-span-6', 7: 'lg:col-span-7', 8: 'lg:col-span-8',
                            9: 'lg:col-span-9', 10: 'lg:col-span-10', 11: 'lg:col-span-11', 12: 'lg:col-span-12',
                        };
                        return (
                            <div key={idx} className={`col-span-12 ${gridMap[widget.grid || 12]}`}>
                                {widget.component}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Default Table Section */}
            {isDefaultTable && (
                <div className="space-y-6">
                    {(tableTitle || tableActions) && (
                        <div className="flex justify-between items-center mb-4">
                            {tableTitle && <h2 className="text-xl font-bold text-gray-800">{tableTitle}</h2>}
                            {tableActions && <div className="flex gap-2">{tableActions}</div>}
                        </div>
                    )}
                    {tableData.length > 0 ? (
                        <TanStackTable columns={tableColumns} data={tableData} />
                    ) : (
                        <div className="bg-white p-12 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-gray-300 border-2 border-dashed border-gray-50">
                            <p className="text-sm">No data available for this view</p>
                        </div>
                    )}
                </div>
            )}

            {/* Widgets Section */}
            {dashboardWidgets.length > 0 && (
                <div className="grid grid-cols-12 gap-8">
                    {dashboardWidgets.map((widget, idx) => {
                        const gridMap: Record<number, string> = {
                            1: 'lg:col-span-1',
                            2: 'lg:col-span-2',
                            3: 'lg:col-span-3',
                            4: 'lg:col-span-4',
                            5: 'lg:col-span-5',
                            6: 'lg:col-span-6',
                            7: 'lg:col-span-7',
                            8: 'lg:col-span-8',
                            9: 'lg:col-span-9',
                            10: 'lg:col-span-10',
                            11: 'lg:col-span-11',
                            12: 'lg:col-span-12',
                        };
                        return (
                            <div key={idx} className={`col-span-12 ${gridMap[widget.grid || 12]}`}>
                                {widget.component}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Extra Section */}
            {extraSlot && (
                <div className="mt-8">
                    {extraSlot}
                </div>
            )}
        </div>
    );
};
