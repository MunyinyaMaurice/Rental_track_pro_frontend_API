import React from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { navigationItems } from "@/lib/navigation";
import type { UserRole } from "@/types/api";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  userRole: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({
  open,
  onClose,
  userRole,
}) => {
  const location = useLocation();

  // Filter navigation items based on user role
  const availableItems = navigationItems.filter(
    (item) => !item.roles || item.roles.includes(userRole)
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div
        className={cn(
          "hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 z-50",
          "bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700"
        )}
      >
        <SidebarContent
          items={availableItems}
          currentPath={location.pathname}
          onItemClick={() => {}} // No need to close on desktop
        />
      </div>

      {/* Mobile sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out lg:hidden",
          "bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Menu
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <SidebarContent
          items={availableItems}
          currentPath={location.pathname}
          onItemClick={onClose}
        />
      </div>
    </>
  );
};

interface SidebarContentProps {
  items: typeof navigationItems;
  currentPath: string;
  onItemClick: () => void;
}

const SidebarContent: React.FC<SidebarContentProps> = ({
  items,
  currentPath,
  onItemClick,
}) => {
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center px-4 py-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">R</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
              Rental Pro
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Clothing Management
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
        {items.map((section) => (
          <div key={section.title} className="space-y-2">
            {/* Section title */}
            {section.title && (
              <h3 className="px-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {section.title}
              </h3>
            )}

            {/* Navigation items */}
            {section.items.map((item) => {
              const isActive =
                currentPath === item.href ||
                (item.href !== "/" && currentPath.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={onItemClick}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                  )}
                >
                  <item.icon
                    className={cn(
                      "h-5 w-5 flex-shrink-0",
                      isActive
                        ? "text-primary-foreground"
                        : "text-gray-500 dark:text-gray-400"
                    )}
                  />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={cn(
                        "ml-auto px-2 py-1 text-xs font-medium rounded-full",
                        isActive
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full"></div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
              Super Admin
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
              System Administrator
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
