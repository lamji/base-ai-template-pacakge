import { 
  LayoutDashboard,
  Truck,
  GraduationCap,
  LucideIcon
} from 'lucide-react';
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
  isDefaultTable?: boolean; // New property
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
  dashboard: DashboardData;
  mockUser: UserProfile;
} = {
  identity: {
    name: 'OrbitNest',
    logo: '/logo.png', // Fallback to icon if not found
    copyright: '© 2024 OrbitNest Analytics',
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
        { label: 'Dashboard', icon: LayoutDashboard, path: '/admin-1/dashboard' }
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

  // Mock Data for Dashboard
  dashboard: {
    actions: [],
    showKpis: true,
    showCharts: true,
    kpis: [
      { id: 'revenue', label: 'Revenue', value: '$12,234', change: '+25%', trend: 'up', color: 'green' },
      { id: 'costs', label: 'Costs', value: '$2,495', change: '-5%', trend: 'down', color: 'red' },
      { id: 'profits', label: 'Profits', value: '$9,274', change: '+15%', trend: 'up', color: 'blue' },
      { id: 'shipments', label: 'Shipments', value: '8,472', change: '-10%', trend: 'down', color: 'red' }
    ],
    charts: [],
    widgets: [],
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
    ]
  }
};
