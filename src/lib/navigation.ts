import {
  LayoutDashboard,
  Building2,
  Store,
  Users,
  UserCog,
  Package,
  Tag,
  ShoppingCart,
  RotateCcw,
  UserX,
  Bell,
  FileText,
  Settings,
  BarChart3,
  AlertTriangle,
  Calendar,
  HelpCircle,
} from "lucide-react";
import type { UserRole } from "@/types/api";

export interface NavigationItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  roles?: UserRole[];
}

export interface NavigationSection {
  title?: string;
  items: NavigationItem[];
  roles?: UserRole[];
}

export const navigationItems: NavigationSection[] = [
  {
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        href: "/",
        icon: LayoutDashboard,
      },
      {
        label: "Analytics",
        href: "/analytics",
        icon: BarChart3,
        roles: ["SUPER_ADMIN", "ADMIN"],
      },
    ],
  },
  {
    title: "Business Management",
    items: [
      {
        label: "Businesses",
        href: "/businesses",
        icon: Building2,
        roles: ["SUPER_ADMIN"],
      },
      {
        label: "Stores",
        href: "/stores",
        icon: Store,
        roles: ["SUPER_ADMIN", "ADMIN"],
      },
      {
        label: "Users",
        href: "/users",
        icon: UserCog,
        roles: ["SUPER_ADMIN", "ADMIN", "MANAGER"],
      },
    ],
  },
  {
    title: "Inventory",
    items: [
      {
        label: "Categories",
        href: "/categories",
        icon: Tag,
        roles: ["SUPER_ADMIN", "ADMIN", "MANAGER"],
      },
      {
        label: "Garments",
        href: "/garments",
        icon: Package,
      },
      {
        label: "Stock Alerts",
        href: "/inventory/alerts",
        icon: AlertTriangle,
        badge: "3",
        roles: ["SUPER_ADMIN", "ADMIN", "MANAGER"],
      },
    ],
  },
  {
    title: "Operations",
    items: [
      {
        label: "Customers",
        href: "/customers",
        icon: Users,
      },
      {
        label: "Rentals",
        href: "/rentals",
        icon: ShoppingCart,
      },
      {
        label: "Returns",
        href: "/returns",
        icon: RotateCcw,
      },
      {
        label: "Blacklist",
        href: "/blacklist",
        icon: UserX,
        roles: ["SUPER_ADMIN", "ADMIN", "MANAGER"],
      },
    ],
  },
  {
    title: "Communication",
    items: [
      {
        label: "Notifications",
        href: "/notifications",
        icon: Bell,
      },
      {
        label: "Reports",
        href: "/reports",
        icon: FileText,
        roles: ["SUPER_ADMIN", "ADMIN", "MANAGER"],
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        label: "Settings",
        href: "/settings",
        icon: Settings,
        roles: ["SUPER_ADMIN", "ADMIN"],
      },
      {
        label: "Schedule",
        href: "/schedule",
        icon: Calendar,
        roles: ["SUPER_ADMIN", "ADMIN"],
      },
      {
        label: "Help & Support",
        href: "/help",
        icon: HelpCircle,
      },
    ],
  },
];

// Quick access items for dashboard
export const quickAccessItems = [
  {
    label: "New Rental",
    href: "/rentals/new",
    icon: ShoppingCart,
    color: "bg-blue-500",
  },
  {
    label: "Add Customer",
    href: "/customers/new",
    icon: Users,
    color: "bg-green-500",
  },
  {
    label: "Add Garment",
    href: "/garments/new",
    icon: Package,
    color: "bg-purple-500",
  },
  {
    label: "Process Return",
    href: "/returns/process",
    icon: RotateCcw,
    color: "bg-orange-500",
  },
];

// Status indicators for navigation badges
export const getNavigationBadges = async () => {
  // This would normally fetch from API
  return {
    stockAlerts: 3,
    overdueRentals: 12,
    pendingReturns: 8,
    notifications: 5,
  };
};
