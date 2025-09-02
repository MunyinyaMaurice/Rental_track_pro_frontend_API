// Base API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  details?: string[];
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// User & Auth types
export type UserRole = "SUPER_ADMIN" | "ADMIN" | "MANAGER" | "CLERK";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  storeId?: string;
  businessId: string;
  createdAt: string;
  updatedAt: string;
  business?: Business;
  store?: Store;
}

export interface AuthResponse
  extends ApiResponse<{
    user: User;
    tokens: {
      accessToken: string;
      refreshToken: string;
      expiresIn: string;
    };
  }> {}

// Business & Store types
export type StoreStatus = "ACTIVE" | "INACTIVE";

export interface Business {
  id: string;
  businessName: string;
  registrationDate: string;
  contactPerson: string;
  createdAt: string;
  updatedAt: string;
  stores?: Store[];
  users?: User[];
  _count?: {
    stores: number;
    users: number;
  };
}

export interface Store {
  id: string;
  name: string;
  location: string;
  businessId: string;
  status: StoreStatus;
  createdAt: string;
  updatedAt: string;
  business?: Business;
  users?: User[];
  garments?: Garment[];
  _count?: {
    users: number;
    garments: number;
    rentalTransactions: number;
    blacklistRecords: number;
  };
}

// Garment & Category types
export type GarmentStatus = "AVAILABLE" | "RENTED" | "LOST" | "DAMAGED";

export interface ItemCategory {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  _count?: {
    garments: number;
  };
}

export interface Garment {
  id: string;
  name: string;
  categoryId: string;
  size: string;
  color: string;
  rentalPrice: string;
  photoURL?: string;
  status: GarmentStatus;
  storeId: string;
  qrCode?: string;
  createdAt: string;
  updatedAt: string;
  category?: ItemCategory;
  store?: Store;
  _count?: {
    rentalTransactions: number;
    returns: number;
  };
}

// Customer types
export type BlacklistStatus = "NONE" | "TEMPORARY" | "PERMANENT";

export interface Customer {
  id: string;
  name: string;
  idNumber: string;
  phone: string;
  blacklistStatus: BlacklistStatus;
  violationHistory?: any[];
  createdAt: string;
  updatedAt: string;
  rentalTransactions?: RentalTransaction[];
  blacklistRecords?: BlacklistRecord[];
  _count?: {
    rentalTransactions: number;
    blacklistRecords: number;
    notificationLogs: number;
  };
  metrics?: CustomerMetrics;
}

export interface CustomerMetrics {
  activeRentalsCount: number;
  overdueRentalsCount: number;
  totalRentals: number;
  totalSpent: number;
  riskScore: number;
}

// Rental & Return types
export type PaymentMethod = "CASH" | "MOMO";
export type ReturnStatus = "ON_TIME" | "LATE" | "LOST" | "DAMAGED";

export interface RentalTransaction {
  id: string;
  customerId: string;
  storeId: string;
  clerkId: string;
  garmentIds: string[];
  paymentAmount: string;
  paymentMethod: PaymentMethod;
  dueDate: string;
  rentalDate: string;
  digitalReceiptLink?: string;
  notes?: string;
  isOverdue: boolean;
  remindersSent: number;
  createdAt: string;
  updatedAt: string;
  customer?: Customer;
  store?: Store;
  clerk?: User;
  garments?: Garment[];
  returns?: Return[];
  _count?: {
    returns: number;
    garments: number;
  };
  analytics?: RentalAnalytics;
  status?: RentalStatus;
}

export interface RentalAnalytics {
  daysRented: number;
  isOverdue: boolean;
  daysOverdue: number;
  totalValue: number;
  returnedCount: number;
  pendingCount: number;
  returnRate: number;
  estimatedLoss: number;
}

export interface RentalStatus {
  status: "ACTIVE" | "COMPLETED" | "PARTIAL" | "OVERDUE" | "CANCELLED";
  completionRate: number;
  urgency: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
}

export interface Return {
  id: string;
  rentalTransactionId: string;
  garmentId: string;
  returnDate: string;
  status: ReturnStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  rentalTransaction?: RentalTransaction;
  garment?: Garment;
}

// Blacklist types
export type BlacklistType = "TEMPORARY" | "PERMANENT";

export interface BlacklistRecord {
  id: string;
  customerId: string;
  reason: string;
  type: BlacklistType;
  violationCount: number;
  storeId?: string;
  isActive: boolean;
  expiryDate?: string;
  createdAt: string;
  updatedAt: string;
  customer?: Customer;
  store?: Store;
}

// Dashboard & Analytics types
export interface DashboardMetrics {
  overview: {
    totalRentals: number;
    totalRevenue: number;
    newCustomers: number;
    totalReturns: number;
    changes: {
      rentals: string;
      revenue: string;
      customers: string;
      returns: string;
    };
  };
  rentals: {
    total: number;
    active: number;
    overdue: number;
    completed: number;
    averageValue: number;
    averageDuration: number;
    completionRate: string;
    overdueRate: string;
  };
  customers: {
    total: number;
    new: number;
    active: number;
    blacklisted: number;
    repeat: number;
    retentionRate: string;
    blacklistRate: string;
  };
  inventory: {
    total: number;
    available: number;
    rented: number;
    damaged: number;
    lost: number;
    utilizationRate: string;
    damageRate: string;
    categoryBreakdown: CategoryBreakdown[];
  };
  financials: {
    totalRevenue: number;
    totalTransactions: number;
    averageTransaction: number;
    paymentMethods: PaymentMethodBreakdown[];
    dailyTrends: DailyRevenue[];
  };
  alerts: SystemAlert[];
}

export interface CategoryBreakdown {
  id: string;
  name: string;
  _count: {
    garments: number;
  };
  garments: any[];
}

export interface PaymentMethodBreakdown {
  method: PaymentMethod;
  count: number;
  totalAmount: number;
}

export interface DailyRevenue {
  date: string;
  revenue: number;
  transaction_count: number;
}

export interface SystemAlert {
  type: "warning" | "info" | "error";
  title: string;
  message: string;
  count: number;
  action: string;
  actionUrl: string;
}

// Notification types
export type NotificationType = "SMS" | "EMAIL";

export interface NotificationLog {
  id: string;
  customerId: string;
  type: NotificationType;
  message: string;
  timestamp: string;
  sentBySystem: boolean;
  deliveryStatus?: string;
  createdAt: string;
  customer?: Customer;
}

// Filter & Search types
export interface BaseFilters {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  startDate?: string;
  endDate?: string;
}

export interface BusinessFilters extends BaseFilters {
  // Business-specific filters
}

export interface StoreFilters extends BaseFilters {
  businessId?: string;
  status?: StoreStatus;
}

export interface GarmentFilters extends BaseFilters {
  categoryId?: string;
  storeId?: string;
  status?: GarmentStatus;
  size?: string;
  color?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface CustomerFilters extends BaseFilters {
  blacklistStatus?: BlacklistStatus;
  storeId?: string;
  hasActiveRentals?: boolean;
  hasOverdueRentals?: boolean;
}

export interface RentalFilters extends BaseFilters {
  customerId?: string;
  storeId?: string;
  status?: "ACTIVE" | "COMPLETED" | "PARTIAL" | "OVERDUE";
  isOverdue?: boolean;
  includeReturns?: boolean;
}

// Form & Input types
export interface LoginForm {
  identifier: string; // email or phone
  password: string;
  rememberMe?: boolean;
}

export interface CreateBusinessForm {
  businessName: string;
  contactPerson: string;
}

export interface CreateStoreForm {
  name: string;
  location: string;
  businessId: string;
  status?: StoreStatus;
}

export interface CreateUserForm {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
  businessId: string;
  storeId?: string;
}

export interface CreateCustomerForm {
  name: string;
  idNumber: string;
  phone: string;
}

export interface CreateGarmentForm {
  name: string;
  categoryId: string;
  size: string;
  color: string;
  rentalPrice: number;
  photoURL?: string;
  status?: GarmentStatus;
  storeId: string;
  qrCode?: string;
}

export interface CreateCategoryForm {
  name: string;
  description?: string;
  isActive?: boolean;
  sortOrder?: number;
}

export interface CreateRentalForm {
  customerId: string;
  garmentIds: string[];
  dueDate: string;
  paymentAmount: number;
  paymentMethod?: PaymentMethod;
  deposit?: number;
  notes?: string;
  storeId?: string;
}

// Statistics & Reports types
export interface BusinessStats {
  totalBusinesses: number;
  activeBusinesses: number;
  totalStores: number;
  totalUsers: number;
  growthMetrics: {
    businessGrowth: string;
    storeGrowth: string;
    userGrowth: string;
  };
}

export interface StoreStats {
  totalUsers: number;
  totalGarments: number;
  activeGarments: number;
  totalRentals: number;
  activeRentals: number;
  overdueRentals: number;
  totalRevenue: number;
  monthlyRevenue: number;
  performance: {
    garmentUtilizationRate: string;
    overdueRate: string;
  };
}

export interface GarmentStats {
  overview: {
    totalGarments: number;
    availableGarments: number;
    rentedGarments: number;
    lostGarments: number;
    damagedGarments: number;
  };
  percentages: {
    availablePercentage: string;
    rentedPercentage: string;
    lostPercentage: string;
    damagedPercentage: string;
  };
  categoryDistribution: Array<{
    categoryId: string;
    categoryName: string;
    count: number;
  }>;
  sizeDistribution: Array<{
    size: string;
    count: number;
  }>;
}

// Error types
export interface ValidationError {
  field: string;
  message: string;
}

export interface ApiError {
  success: false;
  error: string;
  code?: string;
  details?: string[] | ValidationError[];
  field?: string;
}

// Theme & UI types
export type Theme = "light" | "dark" | "system";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  storeId?: string;
  businessId: string;
  createdAt: string;
  updatedAt: string;
  business?: Business;
  store?: Store;
}
