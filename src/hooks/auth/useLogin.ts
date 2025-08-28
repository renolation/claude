import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/auth';
import { useAuthStore } from '../../store/authStore';
import { LoginCredentials, AuthError } from '../../types/auth';
import toast from 'react-hot-toast';

interface UseLoginOptions {
  onSuccess?: () => void;
  onError?: (error: AuthError) => void;
  redirectTo?: string;
}

export const useLogin = (options: UseLoginOptions = {}) => {
  const navigate = useNavigate();
  const { login: loginStore, setError, clearError } = useAuthStore();
  const { redirectTo = '/', onSuccess, onError } = options;

  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      clearError();
      return authService.login(credentials);
    },
    onSuccess: (data) => {
      // Store user and token in store
      loginStore(data.user, data.accessToken);
      
      // Show success message
      toast.success(`Welcome back, ${data.user.name}!`);
      
      // Call custom success handler
      onSuccess?.();
      
      // Navigate to redirect URL or dashboard
      navigate(redirectTo);
    },
    onError: (error: AuthError) => {
      // Store error in state
      setError(error);
      
      // Show error toast
      toast.error(error.message || 'Login failed');
      
      // Call custom error handler
      onError?.(error);
    },
  });

  const login = (credentials: LoginCredentials) => {
    loginMutation.mutate(credentials);
  };

  return {
    login,
    isLoading: loginMutation.isPending,
    error: loginMutation.error,
    isSuccess: loginMutation.isSuccess,
    isError: loginMutation.isError,
    reset: loginMutation.reset,
  };
};