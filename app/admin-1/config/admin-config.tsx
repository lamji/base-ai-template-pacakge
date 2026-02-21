import React from 'react';
import {
  LayoutDashboard,
  Truck,
  GraduationCap,
  Users, // Added
  Bell,
  Settings,
  User,
  LogOut,
  Download,
  Database,
  LucideIcon
} from 'lucide-react';
import { RowActions } from '../../../packages/admin-ui-1/src/index';
import { UserProfile } from '../components/layout/Header';
import { Shipment } from '../presentations/logistics/LogisticsTrackingPage';

export interface NavigationSubItem {
  label: string;
  path: string;
}

export interface HeaderAction {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  icon?: LucideIcon;
  hidden?: boolean;
}

export interface DropdownMenuItem {
  label: string;
  description?: string;
  unread?: boolean;
  onClick?: () => void;
  icon?: LucideIcon;
  badge?: string;
  color?: string;
}

export interface NavigationItem {
  label: string;
  icon: any;
  path: string;
  isDefaultTable?: boolean;
  hasSub?: boolean;
  active?: boolean;
  badge?: string;
  subItems?: NavigationSubItem[];
}

export interface NavigationGroup {
  title: string;
  items: NavigationItem[];
}

export interface KPI {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  color: string;
}

export interface HeaderConfig {
  showNotifications: boolean;
  showMessages: boolean;
  showSettings: boolean;
  showThemeToggle: boolean;
  notifications: DropdownMenuItem[];
  messages: DropdownMenuItem[];
  settings: DropdownMenuItem[];
}

export interface DashboardChart {
  title: string;
  type: 'line' | 'bar' | 'area' | 'pie';
  data: any[];
  dataKey: string;
  categoryKey: string;
  grid?: number; // 1-12 span
  color?: string;
}

export interface DashboardWidget {
  title: string;
  component: React.ReactNode;
  grid?: number; // 1-12 span
}

export interface DashboardData {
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
  clientsColumns?: any[];
  clientsData?: any[];
  topPerformersColumns?: any[];
  topPerformersData?: any[];
  clientStats?: {
    active: number;
    inactive: number;
    leads: number;
    total: number;
  };
}

export interface AppTheme {
  primary: string;
  secondary: string;
  accent: string;
  glass: string;
  blur: string;
}

export interface AppIdentity {
  name: string;
  logo: string;
  copyright: string;
  subtitle?: string;
  footerText?: string;
  theme: AppTheme;
}

export const adminConfig: {
  identity: AppIdentity;
  navigation: NavigationGroup[];
  header: HeaderConfig;
  dashboard: DashboardData;
  mockUser: UserProfile;
} = {
  identity: {
    name: 'OrbitNest',
    logo: '/logo.png',
    copyright: '© 2024 OrbitNest Analytics',
    subtitle: "Logistics Intelligence Platform",
    footerText: "Intelligent Logistics Systems",
    theme: {
      primary: '#6366f1',
      secondary: '#4f46e5',
      accent: '#6366f120',
      glass: 'rgba(255, 255, 255, 0.7)',
      blur: '10px',
    }
  },

  navigation: [
    {
      title: 'Main',
      items: [
        { label: 'Dashboard', icon: LayoutDashboard, path: '/admin-1/dashboard', isDefaultTable: true },
        { label: 'Clients', icon: Users, path: '/admin-1/clients', isDefaultTable: true } // Added
      ]
    },
    {
      title: 'Applications',
      items: [
        {
          label: 'Logistics',
          icon: Truck,
          path: '/admin-1/logistics',
          active: true,
          subItems: [
            { label: 'Tracking', path: '/admin-1/logistics/tracking' },
          ]
        },
        { label: 'Education', icon: GraduationCap, path: '/admin-1/education', badge: 'NEW' }
      ]
    }
  ],

  mockUser: {
    name: 'Patricia Peters',
    role: 'Logistics Manager',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&q=80',
    status: 'Online'
  },

  header: {
    showNotifications: true,
    showMessages: true,
    showSettings: true,
    showThemeToggle: true,
    notifications: [
      { label: 'New Shipment Arrival', description: 'Shipment SHP-001 has arrived at destination', unread: true, icon: Bell },
      { label: 'System Preferences', description: 'Your password will expire in 3 days', unread: false, icon: Settings },
      { label: 'Fleet Update', description: 'Vehicle 4 needs maintenance', unread: true, icon: Truck }
    ],
    messages: [],
    settings: [
      { label: 'Profile', icon: User, onClick: () => alert('Profile Context') },
      { label: 'Account Settings', icon: Settings, onClick: () => alert('Settings Context') },
      { label: 'Log Out', icon: LogOut, onClick: () => alert('Logout Context') }
    ]
  },

  // Mock Data for Dashboard
  dashboard: {
    actions: [
      { label: 'Download Report', onClick: () => alert('Generating PDF...'), icon: Download },
      { label: 'Manage Fleet', variant: 'primary', onClick: () => alert('Opening Fleet Manager...'), icon: Database }
    ],
    showKpis: true,
    showCharts: true,
    kpis: [
      { id: 'revenue', label: 'Revenue', value: '$12,234', change: '+25%', trend: 'up', color: 'green' },
      { id: 'costs', label: 'Costs', value: '$2,495', change: '-5%', trend: 'down', color: 'red' },
      { id: 'profits', label: 'Profits', value: '$9,274', change: '+15%', trend: 'up', color: 'blue' },
      { id: 'shipments', label: 'Shipments', value: '8,472', change: '-10%', trend: 'down', color: 'red' }
    ],
    charts: [
      {
        title: 'Profit Overview',
        type: 'line',
        data: [
          { name: 'Jan', value: 4000 },
          { name: 'Feb', value: 3000 },
          { name: 'Mar', value: 2000 },
          { name: 'Apr', value: 2780 },
          { name: 'May', value: 1890 },
          { name: 'Jun', value: 2390 },
          { name: 'Jul', value: 3490 },
        ],
        dataKey: 'value',
        categoryKey: 'name',
        grid: 12, // Full Width
        color: '#6366f1'
      },
      {
        title: 'Shipment Volume',
        type: 'bar',
        data: [
          { name: 'Week 1', value: 400 },
          { name: 'Week 2', value: 300 },
          { name: 'Week 3', value: 500 },
          { name: 'Week 4', value: 280 },
        ],
        dataKey: 'value',
        categoryKey: 'name',
        grid: 6, // Half Width
        color: '#10b981'
      },
      {
        title: 'Order Sources',
        type: 'area',
        data: [
          { name: 'Direct', value: 2400 },
          { name: 'Search', value: 1398 },
          { name: 'Social', value: 9800 },
        ],
        dataKey: 'value',
        categoryKey: 'name',
        grid: 6, // Half Width
        color: '#f59e0b'
      }
    ],
    widgets: [],
    defaultTableColumns: [
      { accessorKey: 'id', header: 'ID' },
      { accessorKey: 'user', header: 'User' },
      { accessorKey: 'action', header: 'Action' },
      { accessorKey: 'time', header: 'Time' },
    ],
    defaultTableData: [
      { id: '1', user: 'John Doe', action: 'Logged In', time: '10 mins ago' },
      { id: '2', user: 'Jane Smith', action: 'Created Report', time: '25 mins ago' },
      { id: '3', user: 'Alex Ross', action: 'Deleted File', time: '1 hour ago' },
    ],
    yearlyOrderRate: [
      { month: 'Jan', week: 30, monthVal: 20 },
      { month: 'Feb', week: 40, monthVal: 30 },
      { month: 'Mar', week: 35, monthVal: 45 },
      { month: 'Apr', week: 50, monthVal: 38 },
      { month: 'May', week: 60, monthVal: 48 },
      { month: 'Jun', week: 55, monthVal: 52 },
      { month: 'Jul', week: 70, monthVal: 60 },
      { month: 'Aug', week: 75, monthVal: 65 },
      { month: 'Sep', week: 80, monthVal: 70 },
      { month: 'Oct', week: 85, monthVal: 75 }
    ],
    shipments: [
      { id: 'SHP-001', client: 'Global Dynamics', destination: 'Singapore', status: 'In Transit', ETA: '2024-11-20', priority: 'High' },
      { id: 'SHP-002', client: 'Nexus Corp', destination: 'Amsterdam', status: 'Delivered', ETA: '2024-11-15', priority: 'Medium' },
      { id: 'SHP-003', client: 'BioGenix', destination: 'Tokyo', status: 'Delayed', ETA: '2024-11-25', priority: 'Critical' },
      { id: 'SHP-004', client: 'Arkham Arts', destination: 'London', status: 'In Transit', ETA: '2024-11-22', priority: 'Low' },
      { id: 'SHP-005', client: 'Cyberdyne', destination: 'New York', status: 'Delivered', ETA: '2024-11-18', priority: 'High' },
    ],
    clientsColumns: [
      { accessorKey: 'id', header: 'Client ID' },
      { accessorKey: 'name', header: 'Client Name' },
      { accessorKey: 'industry', header: 'Industry' },
      { accessorKey: 'status', header: 'Status' },
      { accessorKey: 'lastContact', header: 'Last Contact' },
    ],
    clientsData: [
      { id: 'CL-001', name: 'Global Dynamics', industry: 'Logistics', status: 'Active', lastContact: '2 days ago' },
      { id: 'CL-002', name: 'Nexus Corp', industry: 'Tech', status: 'Pending', lastContact: '1 week ago' },
      { id: 'CL-003', name: 'BioGenix', industry: 'Healthcare', status: 'Active', lastContact: 'Yesterday' },
      { id: 'CL-004', name: 'Arkham Arts', industry: 'Creative', status: 'Inactive', lastContact: '1 month ago' },
      { id: 'CL-005', name: 'Cyberdyne', industry: 'Robotics', status: 'Active', lastContact: '3 days ago' },
    ],
    topPerformersColumns: [
      {
        accessorKey: 'member',
        header: 'Team Member',
        cell: (info: any) => {
          const { name, avatar, role } = info.getValue() as any;
          return (
            <div className="flex items-center gap-3">
              <img src={avatar} alt={name} className="w-8 h-8 rounded-full object-cover border border-gray-100" />
              <div>
                <p className="text-sm font-bold text-gray-900 leading-none">{name}</p>
                <p className="text-[10px] text-gray-400 font-medium">{role}</p>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: 'deals',
        header: 'Deals Closed',
        cell: (info: any) => <span className="font-black text-gray-700">{info.getValue() as number}</span>,
      },
      {
        accessorKey: 'revenue',
        header: 'Revenue Contribution',
        cell: (info: any) => (
          <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100/50">
            ${(info.getValue() as number).toLocaleString()}
          </span>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Growth Rate',
        cell: (info: any) => (
          <div className="flex items-center gap-2">
            <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${info.getValue() as number}%` }} />
            </div>
            <span className="text-[10px] font-bold text-gray-400">{info.getValue() as number}%</span>
          </div>
        ),
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: (info: any) => (
          <RowActions
            onView={() => alert(`Viewing ${info.row.original.member.name}`)}
            onUpdate={() => alert(`Editing ${info.row.original.member.name}`)}
            onDelete={() => alert(`Deleting ${info.row.original.member.name}`)}
          />
        ),
      }
    ],
    topPerformersData: [
      { member: { name: 'John Doe', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop', role: 'Sales Executive' }, deals: 42, revenue: 125000, status: 85 },
      { member: { name: 'Jane Smith', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', role: 'Account Manager' }, deals: 38, revenue: 98000, status: 72 },
      { member: { name: 'Alex Ross', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop', role: 'Sales Lead' }, deals: 55, revenue: 182000, status: 94 },
      { member: { name: 'Sarah Connor', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop', role: 'Partnerships' }, deals: 29, revenue: 76000, status: 61 },
      { member: { name: 'Michael Scott', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', role: 'Regional Manager' }, deals: 62, revenue: 210000, status: 98 },
      { member: { name: 'Pam Beesly', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', role: 'Customer Success' }, deals: 24, revenue: 45000, status: 55 },
      { member: { name: 'Jim Halpert', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', role: 'Sales Specialist' }, deals: 48, revenue: 132000, status: 88 },
    ],
    clientStats: {
      total: 1250,
      active: 842,
      inactive: 158,
      leads: 250
    }
  }
};
