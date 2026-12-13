import axios from 'axios';
import type {
  ApiResponse,
  AuthResponse,
  Category,
  ComparisonResult,
  ListingSummary,
  MainCategory,
  NotificationEntry,
  PriceAlert,
  PriceHistorySummary,
  Product,
  ProductListing,
  RecommendedDeal,
  Retailer,
  User,
  WishlistItem,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('pw_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('pw_token');
      localStorage.removeItem('pw_user');
    }
    return Promise.reject(error);
  }
);

export const formatINR = (amount?: number | null) => {
  if (amount == null || Number.isNaN(Number(amount))) return '—';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount));
};

export const authApi = {
  register: async (payload: { name: string; email: string; password: string }) => {
    const { data } = await apiClient.post<ApiResponse<AuthResponse>>('/api/auth/register', payload);
    return data.data;
  },
  login: async (payload: { email: string; password: string }) => {
    const { data } = await apiClient.post<ApiResponse<AuthResponse>>('/api/auth/login', payload);
    return data.data;
  },
  me: async () => {
    const { data } = await apiClient.get<ApiResponse<User>>('/api/auth/me');
    return data.data;
  },
};

export const catalogApi = {
  getCategories: async (mainCategory?: MainCategory) => {
    const { data } = await apiClient.get<ApiResponse<Category[]>>('/api/categories', {
      params: mainCategory ? { mainCategory } : undefined,
    });
    return data.data;
  },
  getProducts: async (params?: {
    q?: string;
    mainCategory?: MainCategory;
    categorySlug?: string;
    brand?: string;
    minRating?: number;
  }) => {
    const { data } = await apiClient.get<ApiResponse<Product[]>>('/api/products/search', { params });
    return data.data;
  },
  getProduct: async (id: number) => {
    const { data } = await apiClient.get<ApiResponse<Product>>(`/api/products/${id}`);
    return data.data;
  },
  getBrands: async (mainCategory?: MainCategory) => {
    const { data } = await apiClient.get<ApiResponse<string[]>>('/api/products/brands', {
      params: mainCategory ? { mainCategory } : undefined,
    });
    return data.data;
  },
};

export const retailerApi = {
  getRetailers: async (category?: string) => {
    const { data } = await apiClient.get<ApiResponse<Retailer[]>>('/api/retailers', {
      params: category ? { category } : undefined,
    });
    return data.data;
  },
  getListingSummary: async () => {
    const { data } = await apiClient.get<ApiResponse<Record<string, ListingSummary>>>('/api/listings/summary');
    return data.data;
  },
};

export const comparisonApi = {
  compareProduct: async (productId: number, params?: { size?: string; colour?: string }) => {
    const { data } = await apiClient.get<ApiResponse<ComparisonResult>>(
      `/api/comparisons/product/${productId}`,
      { params }
    );
    return data.data;
  },
  getDeals: async (mainCategory?: MainCategory, limit = 12) => {
    const { data } = await apiClient.get<ApiResponse<ComparisonResult[]>>('/api/comparisons/deals', {
      params: { mainCategory, limit },
    });
    return data.data;
  },
};

export const historyApi = {
  getPriceHistory: async (productId: number, range: '7d' | '30d' | '90d' | '1y' = '30d') => {
    const { data } = await apiClient.get<ApiResponse<PriceHistorySummary>>(
      `/api/price-history/product/${productId}`,
      { params: { range } }
    );
    return data.data;
  },
};

export const recommendationApi = {
  getBestDeals: async (mainCategory?: MainCategory, limit = 8) => {
    const { data } = await apiClient.get<ApiResponse<RecommendedDeal[]>>('/api/recommendations/best-deals', {
      params: { mainCategory, limit },
    });
    return data.data;
  },
  getForProduct: async (productId: number) => {
    const { data } = await apiClient.get<ApiResponse<RecommendedDeal[]>>(
      `/api/recommendations/product/${productId}`
    );
    return data.data;
  },
};

export const wishlistApi = {
  list: async () => {
    const { data } = await apiClient.get<ApiResponse<WishlistItem[]>>('/api/wishlist');
    return data.data;
  },
  add: async (payload: {
    productId: number;
    productName: string;
    brand?: string;
    imageUrl?: string;
    trackedPrice?: number;
    currentLowestPrice?: number;
  }) => {
    const { data } = await apiClient.post<ApiResponse<WishlistItem>>('/api/wishlist', payload);
    return data.data;
  },
  remove: async (productId: number) => {
    await apiClient.delete(`/api/wishlist/${productId}`);
  },
};

export const alertsApi = {
  listAlerts: async () => {
    const { data } = await apiClient.get<ApiResponse<PriceAlert[]>>('/api/alerts');
    return data.data;
  },
  createAlert: async (payload: {
    productId: number;
    productName: string;
    targetPrice: number;
    currentPrice?: number;
  }) => {
    const { data } = await apiClient.post<ApiResponse<PriceAlert>>('/api/alerts', payload);
    return data.data;
  },
  deleteAlert: async (id: number) => {
    await apiClient.delete(`/api/alerts/${id}`);
  },
  listNotifications: async () => {
    const { data } = await apiClient.get<ApiResponse<NotificationEntry[]>>('/api/notifications');
    return data.data;
  },
  markRead: async (id: number) => {
    const { data } = await apiClient.patch<ApiResponse<NotificationEntry>>(`/api/notifications/${id}/read`);
    return data.data;
  },
};

export const adminApi = {
  listUsers: async () => {
    const { data } = await apiClient.get<ApiResponse<User[]>>('/api/admin/users');
    return data.data;
  },
  updateUser: async (id: number, payload: { role?: string; enabled?: boolean }) => {
    const { data } = await apiClient.patch<ApiResponse<User>>(`/api/admin/users/${id}`, payload);
    return data.data;
  },
  listListings: async () => {
    const { data } = await apiClient.get<ApiResponse<ProductListing[]>>('/api/admin/listings');
    return data.data;
  },
  updateListingPrice: async (listingId: number, newPrice: number, productName?: string) => {
    const { data } = await apiClient.patch<ApiResponse<ProductListing>>(
      `/api/admin/listings/${listingId}/price`,
      { newPrice, productName }
    );
    return data.data;
  },
  updateRetailerStatus: async (retailerId: number, integrationStatus: string) => {
    const { data } = await apiClient.patch<ApiResponse<Retailer>>(
      `/api/admin/retailers/${retailerId}/status`,
      { integrationStatus }
    );
    return data.data;
  },
};
