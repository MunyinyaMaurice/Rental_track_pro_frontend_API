import React from "react";
import { Link } from "react-router-dom";
import { Building2, Store, Users, ArrowLeft, Plus } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Businesses Page
export const BusinessesPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Businesses
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage all onboarded businesses
          </p>
        </div>
        <Button asChild>
          <Link to="/businesses/new">
            <Plus className="h-4 w-4 mr-2" />
            Add Business
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Business Directory</CardTitle>
          <CardDescription>
            List of all businesses using the rental platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Businesses Management
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              This page will show a comprehensive list of all businesses with
              filtering and management options.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Stores Page
export const StoresPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Stores
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage store locations across all businesses
          </p>
        </div>
        <Button asChild>
          <Link to="/stores/new">
            <Plus className="h-4 w-4 mr-2" />
            Add Store
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Store Locations</CardTitle>
          <CardDescription>
            All store locations across different businesses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Store className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Store Management
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              This page will display all store locations with management
              capabilities and performance metrics.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Users Page
export const UsersPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Users
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage system users and their permissions
          </p>
        </div>
        <Button asChild>
          <Link to="/users/new">
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>
            All users across the platform with role-based access
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              User Administration
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              This page will show user management with role assignments,
              permissions, and activity monitoring.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// 404 Not Found Page
export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl font-bold text-gray-400">404</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Page not found
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
          Sorry, we couldn't find the page you're looking for. The page might
          have been moved, deleted, or you might have mistyped the URL.
        </p>
        <div className="space-x-4">
          <Button asChild>
            <Link to="/">Go to Dashboard</Link>
          </Button>
          <Button variant="outline" onClick={() => window.history.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
};
