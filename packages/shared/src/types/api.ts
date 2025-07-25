// API Response types
export interface ApiResponse<T = any> {
  status: 'success' | 'error';
  data?: T;
  message?: string;
  errors?: any[];
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  username: string;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    username: string;
  };
  token: string;
  refreshToken: string;
}

// Link types
export interface CreateLinkRequest {
  originalUrl: string;
  customShortCode?: string;
  expiresAt?: string;
}

export interface LinkResponse {
  id: string;
  shortCode: string;
  originalUrl: string;
  shortUrl: string;
  clicks: number;
  isActive: boolean;
  expiresAt: string | null;
  createdAt: string;
}

export interface UpdateLinkRequest {
  originalUrl?: string;
  isActive?: boolean;
  expiresAt?: string | null;
}

// Analytics types
export interface AnalyticsResponse {
  totalClicks: number;
  uniqueVisitors: number;
  topReferers: Array<{ referer: string; count: number }>;
  topCountries: Array<{ country: string; count: number }>;
  clicksByDate: Array<{ date: string; count: number }>;
}
