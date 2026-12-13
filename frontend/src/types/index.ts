export type MainCategory = 'FASHION' | 'ELECTRONICS';
export type Role = 'USER' | 'ADMIN';

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errorCode?: string;
  errors?: Record<string, string>;
  timestamp?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  enabled: boolean;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  tokenType: string;
  user: User;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  mainCategory: MainCategory;
  description: string;
  icon: string;
  displayOrder: number;
  active: boolean;
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  brand: string;
  categoryId: number;
  categoryName: string;
  categorySlug: string;
  mainCategory: MainCategory;
  modelNumber?: string;
  variantGroup?: string;
  description: string;
  imageUrl: string;
  galleryUrls?: string[];
  specifications: Record<string, string>;
  availableSizes?: string[];
  availableColours?: string[];
  materialInfo?: string;
  averageRating: number;
  reviewCount: number;
  active: boolean;
}

export interface ListingSummary {
  productId: number;
  lowestPrice: number;
  originalPrice?: number;
  maxDiscountPercentage: number;
  retailerCount: number;
  lowestRetailerName: string;
  retailerCodes?: string[];
  isMockData: boolean;
}

export interface Retailer {
  id: number;
  code: string;
  retailerName: string;
  websiteUrl: string;
  logoText: string;
  supportedCategory: string;
  integrationStatus: string;
  dataSourceLabel: string;
  avgLatencyMs: number;
  lastSyncedAt?: string;
}

export interface ProductListing {
  id: number;
  productId: number;
  productSku: string;
  retailerId: number;
  retailerCode: string;
  retailerName: string;
  retailerLogoText?: string;
  retailerProductId: string;
  matchedBrand: string;
  matchedModel?: string;
  size?: string;
  colour?: string;
  variant?: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating: number;
  reviewCount: number;
  deliveryCharge: number;
  finalPrice: number;
  estimatedDelivery?: string;
  returnPolicy?: string;
  inStock: boolean;
  purchaseUrl: string;
  isMockData: boolean;
  dataSourceNote?: string;
  isLowestPrice?: boolean;
  dealScore?: number;
  lastUpdated?: string;
}

export interface ComparisonResult {
  product: Product;
  listings: ProductListing[];
  lowestPriceListing?: ProductListing;
  lowestFinalPrice?: number;
  highestFinalPrice?: number;
  savingsAmount?: number;
  maxDiscountPercentage?: number;
  unavailableRetailers: string[];
  partialResult: boolean;
  dataDisclaimer: string;
  comparedAt: string;
}

export interface PricePoint {
  id: number;
  productId: number;
  productListingId: number;
  retailerCode: string;
  retailerName: string;
  price: number;
  originalPrice?: number;
  isSampleData: boolean;
  recordedAt: string;
}

export interface PriceHistorySummary {
  productId: number;
  range: string;
  currentPrice?: number;
  lowestPrice?: number;
  highestPrice?: number;
  averagePrice?: number;
  priceChangePercent?: number;
  trend: 'FALLING' | 'RISING' | 'STABLE';
  containsSampleData: boolean;
  disclaimer: string;
  points: PricePoint[];
}

export interface WishlistItem {
  id: number;
  userId: number;
  productId: number;
  productName: string;
  brand?: string;
  imageUrl?: string;
  trackedPrice?: number;
  currentLowestPrice?: number;
  createdAt: string;
}

export interface PriceAlert {
  id: number;
  userId: number;
  userEmail: string;
  productId: number;
  productName: string;
  targetPrice: number;
  currentPrice?: number;
  status: 'ACTIVE' | 'TRIGGERED' | 'CANCELLED';
  lastTriggeredPrice?: number;
  lastTriggeredAt?: string;
  createdAt: string;
}

export interface NotificationEntry {
  id: number;
  userId: number;
  alertId?: number;
  productId?: number;
  title: string;
  message: string;
  channel: string;
  isRead: boolean;
  createdAt: string;
}

export interface RecommendedDeal {
  product: Product;
  bestListing: ProductListing;
  savingsAmount: number;
  valueScore: number;
  recommendationReason: string;
}
