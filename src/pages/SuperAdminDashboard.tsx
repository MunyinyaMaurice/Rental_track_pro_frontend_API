import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  BarChart3,
  TrendingUp,
  Users,
  Building2,
  Store,
  Package,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { BusinessOverview } from "@/components/dashboard/BusinessOverview";
import { SystemAlerts } from "@/components/dashboard/SystemAlerts";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import api from "@/lib/api";
import { formatCurrency, formatPercentage } from "@/lib/utils";
import type { DashboardMetrics } from "@/types/api";

export const SuperAdminDashboard: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("30");

  // Fetch dashboard data
  const {
    data: dashboardData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["dashboard", selectedPeriod],
    queryFn: () =>
      api.get<DashboardMetrics>("/dashboard", {
        params: { period: selectedPeriod },
      }),
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const metrics = dashboardData?.data;

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (error || !metrics) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Failed to load dashboard
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Unable to fetch dashboard data. Please try again.
          </p>
          <Button onClick={() => window.location.reload()}>
            Reload Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Super Admin Dashboard
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            System-wide overview and analytics
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-sm"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="365">Last year</option>
          </select>
        </div>
      </div>

      {/* System Alerts */}
      {metrics.alerts && metrics.alerts.length > 0 && (
        <SystemAlerts alerts={metrics.alerts} />
      )}

      {/* Quick Actions */}
      <QuickActions userRole="SUPER_ADMIN" />

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Revenue"
          value={formatCurrency(metrics.overview.totalRevenue)}
          change={metrics.overview.changes.revenue}
          icon={TrendingUp}
          trend={
            parseFloat(metrics.overview.changes.revenue) >= 0 ? "up" : "down"
          }
        />

        <MetricCard
          title="Total Rentals"
          value={metrics.overview.totalRentals.toLocaleString()}
          change={metrics.overview.changes.rentals}
          icon={Package}
          trend={
            parseFloat(metrics.overview.changes.rentals) >= 0 ? "up" : "down"
          }
        />

        <MetricCard
          title="New Customers"
          value={metrics.overview.newCustomers.toLocaleString()}
          change={metrics.overview.changes.customers}
          icon={Users}
          trend={
            parseFloat(metrics.overview.changes.customers) >= 0 ? "up" : "down"
          }
        />

        <MetricCard
          title="Return Rate"
          value={formatPercentage(
            (metrics.overview.totalReturns / metrics.overview.totalRentals) *
              100
          )}
          change={metrics.overview.changes.returns}
          icon={BarChart3}
          trend={
            parseFloat(metrics.overview.changes.returns) >= 0 ? "up" : "down"
          }
        />
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="businesses">Businesses</TabsTrigger>
          <TabsTrigger value="operations">Operations</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Chart */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Revenue Trends</CardTitle>
                <CardDescription>
                  Daily revenue over the last {selectedPeriod} days
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RevenueChart data={metrics.financials.dailyTrends} />
              </CardContent>
            </Card>

            {/* Rental Status */}
            <Card>
              <CardHeader>
                <CardTitle>Rental Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Active
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">
                      {metrics.rentals.active}
                    </span>
                    <Badge variant="secondary">
                      {formatPercentage(
                        (metrics.rentals.active / metrics.rentals.total) * 100
                      )}
                    </Badge>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Overdue
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-red-600">
                      {metrics.rentals.overdue}
                    </span>
                    <Badge variant="destructive">
                      {metrics.rentals.overdueRate}
                    </Badge>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Completed
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-green-600">
                      {metrics.rentals.completed}
                    </span>
                    <Badge className="bg-green-100 text-green-800">
                      {metrics.rentals.completionRate}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Total Customers
                  </span>
                  <span className="font-semibold">
                    {metrics.customers.total.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Active This Period
                  </span>
                  <span className="font-semibold">
                    {metrics.customers.active.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Repeat Customers
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">
                      {metrics.customers.repeat.toLocaleString()}
                    </span>
                    <Badge variant="outline">
                      {metrics.customers.retentionRate}
                    </Badge>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-red-600 dark:text-red-400">
                    Blacklisted
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-red-600">
                      {metrics.customers.blacklisted}
                    </span>
                    <Badge variant="destructive">
                      {metrics.customers.blacklistRate}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Business Overview Tab */}
        <TabsContent value="businesses">
          <BusinessOverview />
        </TabsContent>

        {/* Operations Tab */}
        <TabsContent value="operations" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Inventory Status */}
            <Card>
              <CardHeader>
                <CardTitle>Inventory Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Total Items
                  </span>
                  <span className="font-semibold">
                    {metrics.inventory.total.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-green-600 dark:text-green-400">
                    Available
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">
                      {metrics.inventory.available.toLocaleString()}
                    </span>
                    <Badge className="bg-green-100 text-green-800">
                      {(
                        (metrics.inventory.available /
                          metrics.inventory.total) *
                        100
                      ).toFixed(1)}
                      %
                    </Badge>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-blue-600 dark:text-blue-400">
                    Currently Rented
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">
                      {metrics.inventory.rented.toLocaleString()}
                    </span>
                    <Badge variant="secondary">
                      {metrics.inventory.utilizationRate}
                    </Badge>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-yellow-600 dark:text-yellow-400">
                    Damaged
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">
                      {metrics.inventory.damaged.toLocaleString()}
                    </span>
                    <Badge
                      variant="outline"
                      className="text-yellow-600 border-yellow-600"
                    >
                      {metrics.inventory.damageRate}
                    </Badge>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-red-600 dark:text-red-400">
                    Lost
                  </span>
                  <span className="font-semibold text-red-600">
                    {metrics.inventory.lost.toLocaleString()}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <RecentActivity />
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <div className="text-center py-12">
            <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Advanced Analytics
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Detailed analytics and reporting features coming soon.
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Request Analytics Feature
            </Button>
          </div>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600">
                    All systems operational
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Database Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600">Connected</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>API Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600">
                    Response time: 150ms
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Loading skeleton component
const DashboardSkeleton: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"
          ></div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
        <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
      </div>
    </div>
  );
};
