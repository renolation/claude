import axios from 'axios';
import {
  LoginCredentials,
  SignupCredentials,
  AuthResponse,
  RefreshTokenResponse,
  ApiErrorResponse,
  AuthError,
} from '../types/auth';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for httpOnly cookies
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    // Get token from store or memory
    const token = getAccessToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If error is 401 and we haven't already tried to refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Attempt to refresh token
        const refreshResponse = await refreshAccessToken();
        const { accessToken } = refreshResponse;
        
        // Update stored token
        setAccessToken(accessToken);
        
        // Retry original request with new token
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed, redirect to login
        handleAuthError(refreshError as Error);
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Token management (in-memory storage)
let accessToken: string | null = null;

export const getAccessToken = (): string | null => accessToken;

export const setAccessToken = (token: string | null): void => {
  accessToken = token;
};

export const clearAccessToken = (): void => {
  accessToken = null;
};

// Auth service functions
export const authService = {
  /**
   * Login user with email and password
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/auth/login', credentials);
      
      // Store access token in memory
      setAccessToken(response.data.accessToken);
      
      // Refresh token is automatically stored in httpOnly cookie by the server
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Register new user
   */
  async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/auth/signup', credentials);
      
      // Store access token in memory
      setAccessToken(response.data.accessToken);
      
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Even if logout fails on server, clear local tokens
      console.warn('Logout request failed:', error);
    } finally {
      // Always clear local tokens
      clearAccessToken();
    }
  },

  /**
   * Refresh access token using httpOnly refresh token
   */
  async refreshToken(): Promise<RefreshTokenResponse> {
    try {
      const response = await api.post<RefreshTokenResponse>('/auth/refresh');
      
      // Update access token in memory
      setAccessToken(response.data.accessToken);
      
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Get current user profile
   */
  async getProfile(): Promise<{ user: AuthResponse['user'] }> {
    try {
      const response = await api.get<{ user: AuthResponse['user'] }>('/auth/profile');
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Verify if current token is still valid
   */
  async verifyToken(): Promise<boolean> {
    try {
      await api.get('/auth/verify');
      return true;
    } catch (error) {
      return false;
    }
  },
};

/**
 * Refresh access token helper
 */
async function refreshAccessToken(): Promise<RefreshTokenResponse> {
  const response = await axios.post<RefreshTokenResponse>(
    'http://localhost:3001/api/auth/refresh',
    {},
    { withCredentials: true }
  );
  return response.data;
}

/**
 * Handle authentication errors
 */
function handleAuthError(error: Error): void {
  // Clear tokens and redirect to login
  clearAccessToken();
  
  // You can dispatch events or use your routing solution here
  // For now, we'll let the components handle the redirect
  console.error('Authentication error:', error);
}

/**
 * Transform API errors into consistent format
 */
function handleApiError(error: any): AuthError {
  if (error?.response) {
    const apiError = error.response?.data as ApiErrorResponse;
    
    if (apiError?.error) {
      return {
        message: apiError.error.message,
        code: apiError.error.code,
        field: apiError.error.field,
      };
    }
    
    // Handle network errors
    if (error.code === 'NETWORK_ERROR' || error.code === 'ECONNREFUSED') {
      return {
        message: 'Unable to connect to server. Please try again later.',
        code: 'NETWORK_ERROR',
      };
    }
    
    // Handle timeout errors
    if (error.code === 'ECONNABORTED') {
      return {
        message: 'Request timed out. Please try again.',
        code: 'TIMEOUT',
      };
    }
    
    return {
      message: error.message || 'An unexpected error occurred',
      code: error.response?.status?.toString(),
    };
  }
  
  return {
    message: error instanceof Error ? error.message : 'An unexpected error occurred',
  };
}

export default authService;