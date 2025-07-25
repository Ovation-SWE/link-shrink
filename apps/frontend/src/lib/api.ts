import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token interceptor
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// API methods
export const api = {
  // Auth
  auth: {
    register: (data: { email: string; password: string; username: string }) =>
      apiClient.post('/api/auth/register', data),
    login: (data: { email: string; password: string }) =>
      apiClient.post('/api/auth/login', data),
    refreshToken: (refreshToken: string) =>
      apiClient.post('/api/auth/refresh', { refreshToken }),
  },

  // Links
  links: {
    create: (data: { originalUrl: string; customShortCode?: string; expiresAt?: Date }) =>
      apiClient.post('/api/links', data),
    getAll: () => apiClient.get('/api/links'),
    getDetails: (shortCode: string) => apiClient.get(`/api/links/${shortCode}`),
    update: (shortCode: string, data: any) => apiClient.put(`/api/links/${shortCode}`, data),
    delete: (shortCode: string) => apiClient.delete(`/api/links/${shortCode}`),
    getAnalytics: (shortCode: string) => apiClient.get(`/api/links/${shortCode}/analytics`),
  },
};
