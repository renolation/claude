import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { AuthState, User, AuthError } from '../types/auth';

interface AuthActions {
  setUser: (user: User) => void;
  setAccessToken: (token: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: AuthError | null) => void;
  login: (user: User, accessToken: string) => void;
  logout: () => void;
  clearError: () => void;
  refreshToken: (newAccessToken: string) => void;
}

interface AuthStore extends AuthState, AuthActions {}

// Create the store with persistence for user data only (not tokens)
export const useAuthStore = create<AuthStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        user: null,
        accessToken: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,

        // Actions
        setUser: (user: User) =>
          set(
            (state) => ({
              ...state,
              user,
              isAuthenticated: !!user,
            }),
            false,
            'setUser'
          ),

        setAccessToken: (accessToken: string) =>
          set(
            (state) => ({
              ...state,
              accessToken,
              isAuthenticated: !!state.user && !!accessToken,
            }),
            false,
            'setAccessToken'
          ),

        setLoading: (isLoading: boolean) =>
          set(
            (state) => ({
              ...state,
              isLoading,
            }),
            false,
            'setLoading'
          ),

        setError: (error: AuthError | null) =>
          set(
            (state) => ({
              ...state,
              error,
              isLoading: false,
            }),
            false,
            'setError'
          ),

        login: (user: User, accessToken: string) =>
          set(
            () => ({
              user,
              accessToken,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            }),
            false,
            'login'
          ),

        logout: () =>
          set(
            () => ({
              user: null,
              accessToken: null,
              isAuthenticated: false,
              isLoading: false,
              error: null,
            }),
            false,
            'logout'
          ),

        clearError: () =>
          set(
            (state) => ({
              ...state,
              error: null,
            }),
            false,
            'clearError'
          ),

        refreshToken: (newAccessToken: string) =>
          set(
            (state) => ({
              ...state,
              accessToken: newAccessToken,
              isAuthenticated: !!state.user && !!newAccessToken,
            }),
            false,
            'refreshToken'
          ),
      }),
      {
        name: 'auth-storage',
        // Only persist user data, not tokens (tokens are stored in memory only)
        partialize: (state) => ({
          user: state.user,
        }),
        // Custom merge function to handle rehydration
        merge: (persistedState, currentState) => ({
          ...currentState,
          ...(persistedState as Partial<AuthState>),
          // Always reset tokens and auth state on rehydration
          accessToken: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        }),
      }
    ),
    {
      name: 'auth-store',
    }
  )
);

// Selector hooks for better performance
export const useAuth = () => useAuthStore((state) => state);
export const useUser = () => useAuthStore((state) => state.user);
export const useIsAuthenticated = () => useAuthStore((state) => state.isAuthenticated);
export const useAuthLoading = () => useAuthStore((state) => state.isLoading);
export const useAuthError = () => useAuthStore((state) => state.error);