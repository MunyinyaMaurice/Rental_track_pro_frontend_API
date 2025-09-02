import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { MainLayout } from "@/components/layout/MainLayout";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { LoginPage } from "@/pages/auth/LoginPage";
import { SuperAdminDashboard } from "@/pages/SuperAdminDashboard";
import { BusinessesPage } from "@/pages/BusinessesPage";
import { StoresPage } from "@/pages/StoresPage";
import { UsersPage } from "@/pages/UsersPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { useAuthStore } from "@/store/authStore";
import "@/globals.css";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error: any) => {
        // Don't retry on 4xx errors
        if (error?.response?.status >= 400 && error?.response?.status < 500) {
          return false;
        }
        return failureCount < 3;
      },
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
    mutations: {
      retry: false,
    },
  },
});

function App() {
  const { refreshAuth, isAuthenticated } = useAuthStore();

  // Initialize auth on app load
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token && !isAuthenticated) {
      refreshAuth();
    }
  }, [refreshAuth, isAuthenticated]);

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="App min-h-screen bg-background font-sans antialiased">
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected routes */}
            <Route
              path="/*"
              element={
                <AuthGuard>
                  <MainLayout>
                    <Routes>
                      {/* Dashboard */}
                      <Route path="/" element={<SuperAdminDashboard />} />

                      {/* Business Management */}
                      <Route path="/businesses" element={<BusinessesPage />} />
                      <Route
                        path="/businesses/new"
                        element={<div>Create Business Page</div>}
                      />
                      <Route
                        path="/businesses/:id"
                        element={<div>Business Details Page</div>}
                      />

                      <Route path="/stores" element={<StoresPage />} />
                      <Route
                        path="/stores/new"
                        element={<div>Create Store Page</div>}
                      />
                      <Route
                        path="/stores/:id"
                        element={<div>Store Details Page</div>}
                      />

                      <Route path="/users" element={<UsersPage />} />
                      <Route
                        path="/users/new"
                        element={<div>Create User Page</div>}
                      />
                      <Route
                        path="/users/:id"
                        element={<div>User Details Page</div>}
                      />

                      {/* Inventory Management */}
                      <Route
                        path="/categories"
                        element={<div>Categories Page</div>}
                      />
                      <Route
                        path="/garments"
                        element={<div>Garments Page</div>}
                      />
                      <Route
                        path="/inventory/alerts"
                        element={<div>Inventory Alerts Page</div>}
                      />

                      {/* Operations */}
                      <Route
                        path="/customers"
                        element={<div>Customers Page</div>}
                      />
                      <Route
                        path="/customers/new"
                        element={<div>Create Customer Page</div>}
                      />

                      <Route
                        path="/rentals"
                        element={<div>Rentals Page</div>}
                      />
                      <Route
                        path="/rentals/new"
                        element={<div>Create Rental Page</div>}
                      />
                      <Route
                        path="/rentals/:id"
                        element={<div>Rental Details Page</div>}
                      />

                      <Route
                        path="/returns"
                        element={<div>Returns Page</div>}
                      />
                      <Route
                        path="/returns/process"
                        element={<div>Process Returns Page</div>}
                      />

                      <Route
                        path="/blacklist"
                        element={<div>Blacklist Page</div>}
                      />

                      {/* Communication */}
                      <Route
                        path="/notifications"
                        element={<div>Notifications Page</div>}
                      />
                      <Route
                        path="/reports"
                        element={<div>Reports Page</div>}
                      />

                      {/* System */}
                      <Route
                        path="/analytics"
                        element={<div>Analytics Page</div>}
                      />
                      <Route
                        path="/settings"
                        element={<div>Settings Page</div>}
                      />
                      <Route
                        path="/schedule"
                        element={<div>Schedule Page</div>}
                      />
                      <Route
                        path="/help"
                        element={<div>Help & Support Page</div>}
                      />

                      {/* 404 */}
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </MainLayout>
                </AuthGuard>
              }
            />
          </Routes>

          {/* Global toast notifications */}
          <Toaster />
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
