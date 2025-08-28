import { useCallback, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { authService, setAccessToken } from '../../services/auth';

export const useAuth = () => {
  const {
    user,
    accessToken,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout: logoutStore,
    setLoading,
    setError,
    clearError,
    refreshToken,
  } = useAuthStore();

  /**
   * Initialize auth state on app load
   */
  const initializeAuth = useCallback(async () => {
    if (!user) return;

    setLoading(true);
    clearError();

    try {
      // Try to refresh token to get a valid access token
      const tokens = await authService.refreshToken();
      refreshToken(tokens.accessToken);
    } catch (error) {
      // Refresh failed, user needs to login again
      logoutStore();
    } finally {
      setLoading(false);
    }
  }, [user, setLoading, clearError, refreshToken, logoutStore]);

  /**
   * Logout user and clear all auth state
   */
  const logout = useCallback(async () => {
    setLoading(true);
    clearError();

    try {
      await authService.logout();
    } catch (error) {
      // Even if logout fails on server, we still want to clear local state
      console.warn('Logout request failed:', error);
    } finally {
      logoutStore();
      setLoading(false);
    }
  }, [logoutStore, setLoading, clearError]);

  /**
   * Check if user is authenticated and token is valid
   */
  const checkAuth = useCallback(async (): Promise<boolean> => {
    if (!accessToken || !user) {
      return false;
    }

    try {
      const isValid = await authService.verifyToken();
      if (!isValid) {
        // Try to refresh token
        const tokens = await authService.refreshToken();
        refreshToken(tokens.accessToken);
        return true;
      }
      return true;
    } catch (error) {
      // Token refresh failed, user needs to login again
      logoutStore();
      return false;
    }
  }, [accessToken, user, refreshToken, logoutStore]);

  /**
   * Refresh user profile data
   */
  const refreshProfile = useCallback(async () => {
    if (!isAuthenticated) return;

    setLoading(true);
    clearError();

    try {
      const { user: updatedUser } = await authService.getProfile();
      login(updatedUser, accessToken || '');
    } catch (error) {
      setError({
        message: 'Failed to refresh profile',
      });
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, accessToken, login, setLoading, setError, clearError]);

  // Initialize auth on mount
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  // Sync access token with service
  useEffect(() => {
    setAccessToken(accessToken);
  }, [accessToken]);

  return {
    // State
    user,
    isAuthenticated,
    isLoading,
    error,

    // Actions
    logout,
    checkAuth,
    refreshProfile,
    clearError,
  };
};