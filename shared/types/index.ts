// User Types
export interface User {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  bio?: string;
  location?: string;
  phone?: string;
  isVerified: boolean;
  ecoScore: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile extends User {
  rating: number;
  totalSales: number;
  totalPurchases: number;
  joinDate: Date;
  badges: Badge[];
}

// Item Types
export interface Item {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  condition: ItemCondition;
  category: Category;
  subcategory?: string;
  images: string[];
  location: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  sellerId: string;
  seller: User;
  status: ItemStatus;
  ecoScore: number;
  carbonFootprint?: number;
  tags: string[];
  isDonation: boolean;
  donationTarget?: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum ItemCondition {
  NEW = 'new',
  LIKE_NEW = 'like_new',
  GOOD = 'good',
  FAIR = 'fair',
  POOR = 'poor'
}

export enum ItemStatus {
  ACTIVE = 'active',
  SOLD = 'sold',
  PENDING = 'pending',
  CANCELLED = 'cancelled',
  DONATED = 'donated'
}

export enum Category {
  ELECTRONICS = 'electronics',
  CLOTHING = 'clothing',
  FURNITURE = 'furniture',
  BOOKS = 'books',
  SPORTS = 'sports',
  HOME_GARDEN = 'home_garden',
  TOYS = 'toys',
  VEHICLES = 'vehicles',
  OTHER = 'other'
}

// Badge Types
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  criteria: BadgeCriteria;
}

export interface BadgeCriteria {
  type: 'sales' | 'purchases' | 'donations' | 'eco_score' | 'community';
  threshold: number;
  timeframe?: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'all_time';
}

// Message Types
export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  content: string;
  type: MessageType;
  isRead: boolean;
  createdAt: Date;
}

export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  OFFER = 'offer',
  SYSTEM = 'system'
}

export interface Conversation {
  id: string;
  participants: string[];
  itemId?: string;
  lastMessage?: Message;
  unreadCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// Transaction Types
export interface Transaction {
  id: string;
  itemId: string;
  buyerId: string;
  sellerId: string;
  amount: number;
  status: TransactionStatus;
  paymentMethod: PaymentMethod;
  paymentId?: string;
  shippingAddress?: Address;
  trackingNumber?: string;
  completedAt?: Date;
  createdAt: Date;
}

export enum TransactionStatus {
  PENDING = 'pending',
  PAID = 'paid',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded'
}

export enum PaymentMethod {
  STRIPE = 'stripe',
  PAYPAL = 'paypal',
  CASH = 'cash',
  BANK_TRANSFER = 'bank_transfer'
}

// Address Types
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

// Review Types
export interface Review {
  id: string;
  transactionId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number;
  comment?: string;
  type: ReviewType;
  createdAt: Date;
}

export enum ReviewType {
  SELLER = 'seller',
  BUYER = 'buyer',
  ITEM = 'item'
}

// Search and Filter Types
export interface SearchFilters {
  query?: string;
  category?: Category;
  subcategory?: string;
  minPrice?: number;
  maxPrice?: number;
  condition?: ItemCondition[];
  location?: string;
  radius?: number;
  isDonation?: boolean;
  ecoScore?: number;
  tags?: string[];
  sortBy?: SortOption;
  sortOrder?: 'asc' | 'desc';
}

export enum SortOption {
  PRICE = 'price',
  DATE = 'date',
  DISTANCE = 'distance',
  ECO_SCORE = 'eco_score',
  RATING = 'rating'
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  password: string;
  confirmPassword: string;
  location?: string;
  phone?: string;
}

export interface ItemForm {
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  condition: ItemCondition;
  category: Category;
  subcategory?: string;
  images: File[];
  location: string;
  tags: string[];
  isDonation: boolean;
  donationTarget?: string;
}

// Dashboard Types
export interface DashboardStats {
  totalListings: number;
  activeListings: number;
  totalSales: number;
  totalRevenue: number;
  ecoScore: number;
  carbonSaved: number;
  badges: Badge[];
  recentActivity: Activity[];
}

export interface Activity {
  id: string;
  type: ActivityType;
  description: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export enum ActivityType {
  ITEM_LISTED = 'item_listed',
  ITEM_SOLD = 'item_sold',
  ITEM_PURCHASED = 'item_purchased',
  ITEM_DONATED = 'item_donated',
  REVIEW_RECEIVED = 'review_received',
  BADGE_EARNED = 'badge_earned',
  MESSAGE_RECEIVED = 'message_received'
}
