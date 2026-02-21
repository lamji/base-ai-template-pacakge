import React$1 from 'react';
import { LucideIcon } from 'lucide-react';
import { ColumnDef } from '@tanstack/react-table';

interface Shipment {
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
declare const LogisticsTrackingPage: ({ shipments }: LogisticsTrackingPageProps) => React$1.JSX.Element;

interface NavigationSubItem {
    label: string;
    path: string;
}
interface HeaderAction {
    label: string;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    icon?: LucideIcon;
    hidden?: boolean;
}
interface DropdownMenuItem {
    label: string;
    description?: string;
    unread?: boolean;
    onClick?: () => void;
    icon?: LucideIcon;
    badge?: string;
    color?: string;
}
interface NavigationItem {
    label: string;
    icon: any;
    path: string;
    isDefaultTable?: boolean;
    hasSub?: boolean;
    active?: boolean;
    badge?: string;
    subItems?: NavigationSubItem[];
}
interface NavigationGroup {
    title: string;
    items: NavigationItem[];
}
interface KPI {
    id: string;
    label: string;
    value: string;
    change: string;
    trend: 'up' | 'down';
    color: string;
}
interface DashboardChart {
    title: string;
    type: 'line' | 'bar' | 'area' | 'pie';
    data: any[];
    dataKey: string;
    categoryKey: string;
    grid?: number;
    color?: string;
}
interface DashboardWidget {
    title: string;
    component: React.ReactNode;
    grid?: number;
}
interface DashboardData {
    actions: HeaderAction[];
    showKpis: boolean;
    showCharts: boolean;
    kpis: KPI[];
    charts: DashboardChart[];
    widgets: DashboardWidget[];
    isDefaultTable?: boolean;
    defaultTableColumns?: any[];
    defaultTableData?: any[];
    yearlyOrderRate: Record<string, string | number>[];
    shipments: Shipment[];
}
interface AppTheme {
    primary: string;
    secondary: string;
    accent: string;
    glass: string;
    blur: string;
}
interface AppIdentity {
    name: string;
    logo: string;
    copyright: string;
    subtitle?: string;
    footerText?: string;
    theme: AppTheme;
}
declare const adminConfig: {
    identity: AppIdentity;
    navigation: NavigationGroup[];
    dashboard: DashboardData;
    mockUser: UserProfile;
};

interface UserProfile {
    name: string;
    role: string;
    avatar: string;
    status: 'Online' | 'Offline' | 'Busy';
}
interface HeaderProps {
    user: UserProfile;
    searchPlaceholder?: string;
    onSearch?: (term: string) => void;
    onThemeToggle?: (mode: 'light' | 'dark') => void;
    isDarkMode?: boolean;
    notifications?: DropdownMenuItem[];
    messages?: DropdownMenuItem[];
    settings?: DropdownMenuItem[];
    showNotifications?: boolean;
    showMessages?: boolean;
    showSettings?: boolean;
    showThemeToggle?: boolean;
}
declare const Header: ({ user, searchPlaceholder, onSearch, onThemeToggle, isDarkMode, notifications, messages, settings, showNotifications, showMessages, showSettings, showThemeToggle }: HeaderProps) => React$1.JSX.Element;

interface AdminLayoutProps {
    children: React$1.ReactNode;
    identity: AppIdentity;
    navigation: NavigationGroup[];
    user: UserProfile;
    searchPlaceholder?: string;
    onSearch?: (term: string) => void;
    onThemeToggle?: (mode: 'light' | 'dark') => void;
    isDarkMode?: boolean;
    notifications?: DropdownMenuItem[];
    messages?: DropdownMenuItem[];
    settings?: DropdownMenuItem[];
    showNotifications?: boolean;
    showMessages?: boolean;
    showSettings?: boolean;
    showThemeToggle?: boolean;
    showFooter?: boolean;
}
declare const AdminLayout: ({ children, identity, navigation, user, searchPlaceholder, onSearch, onThemeToggle, isDarkMode, notifications, messages, settings, showNotifications, showMessages, showSettings, showThemeToggle, showFooter }: AdminLayoutProps) => React$1.JSX.Element;

interface SidebarProps {
    identity: AppIdentity;
    navigation: NavigationGroup[];
}
declare const Sidebar: ({ identity, navigation }: SidebarProps) => React$1.JSX.Element;

interface StatCardProps {
    label: string;
    value: string;
    change: string;
    trend: 'up' | 'down';
    color: string;
}
declare const StatCard: ({ label, value, change, trend, color }: StatCardProps) => React$1.JSX.Element;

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
    tableActions?: React$1.ReactNode;
    onViewRow?: (row: any) => void;
    onUpdateRow?: (row: any) => void;
    topWidgets?: DashboardWidget[];
    yearlyOrderRate?: Record<string, string | number>[];
    chartsSlot?: React$1.ReactNode;
    extraSlot?: React$1.ReactNode;
    showKpis?: boolean;
    showCharts?: boolean;
}
declare const DashboardView: ({ title, subtitle, kpis, actions, charts, dashboardWidgets, isDefaultTable, tableColumns, tableData, tableTitle, tableActions, onViewRow, onUpdateRow, topWidgets, yearlyOrderRate, chartsSlot, extraSlot, showKpis, showCharts }: DashboardViewProps) => React$1.JSX.Element;

interface TanStackTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
}
declare function TanStackTable<TData, TValue>({ columns, data, }: TanStackTableProps<TData, TValue>): React$1.JSX.Element;

interface RowActionsProps {
    onView?: () => void;
    onUpdate?: () => void;
    onDelete?: () => void;
}
declare const RowActions: React$1.FC<RowActionsProps>;

export { AdminLayout, type AppIdentity, type AppTheme, type DashboardChart, type DashboardData, DashboardView, type DashboardWidget, type DropdownMenuItem, Header, type HeaderAction, type KPI, LogisticsTrackingPage, type NavigationGroup, type NavigationItem, type NavigationSubItem, RowActions, type Shipment, Sidebar, StatCard, TanStackTable, type UserProfile, adminConfig };
