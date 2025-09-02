import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  TrendingUp,
  AlertTriangle,
  Building2,
  Store,
  Users,
  Package,
  ShoppingCart,
  RotateCcw,
  Bell,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency, formatRelativeDate } from '@/lib/utils';
import type { SystemAlert, UserRole } from '@/types/api';

// Metric Card Component
interface MetricCardProps {
  title: string;
  value: string | number;
  change: string;
  icon: React.ComponentType<{ className?: string }>;
  trend: 'up' | 'down' | 'neutral';
  href?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  trend,
  href,
}) => {
  const changeNum = parseFloat(change);
  const isPositive = changeNum >= 0;

  const content = (
    <Card className="hover:shadow-md transition-shadow cursor-pointer">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
          {isPositive ? (
            <ArrowUpRight className="h-3 w-3 text-green-500" />
          ) : (
            <ArrowDownRight className="h-3 w-3 text-red-500" />
          )}
          <span className={isPositive ? 'text-green-600' : 'text-red-600'}>
            {Math.abs(changeNum).toFixed(1)}% from last period
          </span>
        </div>
      </CardContent>
    </Card>
  );

  return href ? <Link to={href}>{content}</Link> : content;
};

// Quick Actions Component
interface QuickActionsProps {
  userRole: UserRole;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ userRole }) => {
  const getQuickActions = () => {
    const commonActions = [
      {
        title: 'New Rental',
        description: 'Create a new rental transaction',
        icon: ShoppingCart,
        href: '/rentals/new',
        color: 'bg-blue-500 hover:bg-blue-600',
      },
      {
        title: 'Add Customer',
        description: 'Register a new customer',
        icon: Users,
        href: '/customers/new',
        color: 'bg-green-500 hover:bg-green-600',
      },
      {
        title: 'Process Return',
        description: 'Process item returns',
        icon: RotateCcw,
        href: '/returns/process',
        color: 'bg-orange-500 hover:bg-orange-600',
      },
    ];

    const adminActions = [
      {
        title: 'Add Business',
        description: 'Onboard new business',
        icon: Building2,
        href: '/businesses/new',
        color: 'bg-purple-500 hover:bg-purple-600',
      },
      {
        title: 'Add Store',
        description: 'Create new store location',
        icon: Store,
        href: '/stores/new',
        color: 'bg-indigo-500 hover:bg-indigo-600',
      },
      {
        title: 'Add Garment',
        description: 'Add new inventory item',
        icon: Package,
        href: '/garments/new',
        color: 'bg-pink-500 hover:bg-pink-600',
      },
    ];

    return userRole === 'SUPER_ADMIN' 
      ? [...commonActions, ...adminActions] 
      : commonActions;
  };

  const actions = getQuickActions();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>
          Common tasks and operations
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {actions.map((action) => (
            <Link
              key={action.href}
              to={action.href}
              className="group"
            >
              <div className="flex flex-col items-center p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                <div className={`p-3 rounded-full ${action.color} mb-3`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-medium text-sm text-center mb-1 group-hover:text-primary">
                  {action.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                  {action.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

// System Alerts Component
interface SystemAlertsProps {
  alerts: SystemAlert[];
}

export const SystemAlerts: React.FC<SystemAlertsProps> = ({ alerts }) => {
  const getAlertColor = (type: string) => {
    switch (type) {
      case 'error':
        return 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/10';
      case 'warning':
        return 'border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/10';
      default:
        return 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/10';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      default:
        return <Bell className="h-5 w-5 text-blue-600" />;
    }
  };

  if (alerts.length === 0) return null;

  return (
    <div className="space-y-3">
      {alerts.map((alert, index) => (
        <div
          key={index}
          className={`p-4 rounded-lg border ${getAlertColor(alert.type)}`}
        >
          <div className="flex items-start space-x-3">
            {getAlertIcon(alert.type)}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                {alert.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {alert.message}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              {alert.count > 0 && (
                <Badge variant="secondary">
                  {alert.count}
                </Badge>
              )}
              <Button
                size="sm"
                variant="outline"
                asChild
              >
                <Link to={alert.actionUrl}>
                  {alert.action}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Business Overview Component
export const BusinessOverview: React.FC = () => {
  // This would normally fetch data from API
  const businessStats = {
    totalBusinesses: 145,
    activeBusinesses: 142,
    totalStores: 387,
    totalUsers: 1250,
    growthMetrics: {
      businessGrowth: '+12.5',
      storeGrowth: '+8.3',
      userGrowth: '+15.2',
    },
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Businesses"
          value={businessStats.totalBusinesses.toLocaleString()}
          change={businessStats.growthMetrics.businessGrowth}
          icon={Building2}
          trend="up"
          href="/businesses"
        />
        
        <MetricCard
          title="Active Businesses"
          value={businessStats.activeBusinesses.toLocaleString()}
          change="0"
          icon={TrendingUp}
          trend="neutral"
        />
        
        <MetricCard
          title="Total Stores"
          value={businessStats.totalStores.toLocaleString()}
          change={businessStats.growthMetrics.storeGrowth}
          icon={Store}
          trend="up"
          href="/stores"
        />
        
        <MetricCard
          title="Total Users"
          value={businessStats.totalUsers.toLocaleString()}
          change={businessStats.growthMetrics.userGrowth}
          icon={Users}
          trend="up"
          href="/users"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Businesses</CardTitle>
            <CardDescription>
              Recently onboarded businesses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Elite Fashion Rentals', stores: 3, users: 12, date: '2024-01-15' },
                { name: 'Glamour Clothing Co.', stores: 2, users: 8, date: '2024-01-14' },
                { name: 'Trendy Threads Ltd.', stores: 1, users: 4, date: '2024-01-13' },
              ].map((business, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                  <div>
                    <p className="font-medium text-sm">{business.name}</p>
                    <p className="text-xs text-gray-500">
                      {formatCurrency(business.revenue)} revenue
                    </p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">
                    {business.growth}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Recent Activity Component
export const RecentActivity: React.FC = () => {
  // Mock data - would come from API
  const activities = [
    {
      type: 'rental_created',
      description: 'New rental created by John Doe',
      timestamp: '2024-01-15T10:30:00Z',
      details: { amount: 1500, items: 3 },
    },
    {
      type: 'customer_registered',
      description: 'New customer: Jane Smith',
      timestamp: '2024-01-15T09:45:00Z',
      details: { phone: '0781234567' },
    },
    {
      type: 'item_returned',
      description: 'Wedding dress returned by Mary Johnson',
      timestamp: '2024-01-15T09:15:00Z',
      details: { status: 'ON_TIME' },
    },
    {
      type: 'business_created',
      description: 'New business onboarded: Elite Fashions',
      timestamp: '2024-01-15T08:30:00Z',
      details: { stores: 2 },
    },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'rental_created':
        return <ShoppingCart className="h-4 w-4 text-blue-600" />;
      case 'customer_registered':
        return <Users className="h-4 w-4 text-green-600" />;
      case 'item_returned':
        return <RotateCcw className="h-4 w-4 text-orange-600" />;
      case 'business_created':
        return <Building2 className="h-4 w-4 text-purple-600" />;
      default:
        return <Bell className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>
          Latest system activities and events
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-0.5">
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {activity.description}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {formatRelativeDate(activity.timestamp)}
                </p>
              </div>
              {activity.details.amount && (
                <Badge variant="outline">
                  {formatCurrency(activity.details.amount)}
                </Badge>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
          <Button variant="ghost" size="sm" className="w-full">
            View All Activity
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

// Revenue Chart Component (placeholder)
interface RevenueChartProps {
  data: any[];
}

export const RevenueChart: React.FC<RevenueChartProps> = ({ data }) => {
  return (
    <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
      <div className="text-center">
        <TrendingUp className="h-8 w-8 text-gray-400 mx-auto mb-2" />
        <p className="text-sm text-gray-500">Revenue chart will be rendered here</p>
        <p className="text-xs text-gray-400 mt-1">Integration with chart library needed</p>
      </div>
    </div>
  );
};

// Tabs Components (simplified)
export const Tabs: React.FC<{ defaultValue: string; className?: string; children: React.ReactNode }> = ({ 
  defaultValue, 
  className, 
  children 
}) => {
  const [activeTab, setActiveTab] = React.useState(defaultValue);
  
  return (
    <div className={className}>
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { activeTab, setActiveTab });
        }
        return child;
      })}
    </div>
  );
};

export const TabsList: React.FC<{ className?: string; children: React.ReactNode; activeTab?: string; setActiveTab?: (tab: string) => void }> = ({ 
  className, 
  children,
  activeTab,
  setActiveTab 
}) => {
  return (
    <div className={`inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground ${className}`}>
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { activeTab, setActiveTab });
        }
        return child;
      })}
    </div>
  );
};

export const TabsTrigger: React.FC<{ 
  value: string; 
  children: React.ReactNode; 
  activeTab?: string; 
  setActiveTab?: (tab: string) => void;
}> = ({ value, children, activeTab, setActiveTab }) => {
  const isActive = activeTab === value;
  
  return (
    <button
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${
        isActive 
          ? 'bg-background text-foreground shadow-sm' 
          : 'hover:bg-background/80'
      }`}
      onClick={() => setActiveTab?.(value)}
    >
      {children}
    </button>
  );
};

export const TabsContent: React.FC<{ 
  value: string; 
  className?: string; 
  children: React.ReactNode; 
  activeTab?: string; 
}> = ({ value, className, children, activeTab }) => {
  if (activeTab !== value) return null;
  
  return (
    <div className={`mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${className}`}>
      {children}
    </div>
  );
};sm">{business.name}</p>
                    <p className="text-xs text-gray-500">
                      {business.stores} stores, {business.users} users
                    </p>
                  </div>
                  <p className="text-xs text-gray-500">
                    {formatRelativeDate(business.date)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Business Performance</CardTitle>
            <CardDescription>
              Top performing businesses this month
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Premium Rentals Inc.', revenue: 45000, growth: '+18.2' },
                { name: 'Fashion Forward Co.', revenue: 38500, growth: '+12.8' },
                { name: 'Style Station Ltd.', revenue: 32100, growth: '+9.5' },
              ].map((business, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                  <div>
                    <p className="font-medium text-