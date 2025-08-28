import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/auth';
import { useAuthStore } from '../../store/authStore';
import { SignupCredentials, AuthError } from '../../types/auth';
import toast from 'react-hot-toast';

interface UseSignupOptions {
  onSuccess?: () => void;
  onError?: (error: AuthError) => void;
  redirectTo?: string;
}

export const useSignup = (options: UseSignupOptions = {}) => {
  const navigate = useNavigate();
  const { login: loginStore, setError, clearError } = useAuthStore();
  const { redirectTo = '/', onSuccess, onError } = options;

  const signupMutation = useMutation({
    mutationFn: async (credentials: SignupCredentials) => {
      clearError();
      
      // Client-side validation
      if (credentials.password !== credentials.confirmPassword) {
        throw new Error('Passwords do not match');
      }
      
      if (credentials.password.length < 8) {
        throw new Error('Password must be at least 8 characters long');
      }
      
      return authService.signup(credentials);
    },
    onSuccess: (data) => {
      // Store user and token in store
      loginStore(data.user, data.accessToken);
      
      // Show success message
      toast.success(`Welcome, ${data.user.name}! Your account has been created.`);
      
      // Call custom success handler
      onSuccess?.();
      
      // Navigate to redirect URL or dashboard
      navigate(redirectTo);
    },
    onError: (error: AuthError) => {
      // Store error in state
      setError(error);
      
      // Show error toast
      toast.error(error.message || 'Signup failed');
      
      // Call custom error handler
      onError?.(error);
    },
  });

  const signup = (credentials: SignupCredentials) => {
    signupMutation.mutate(credentials);
  };

  return {
    signup,
    isLoading: signupMutation.isPending,
    error: signupMutation.error,
    isSuccess: signupMutation.isSuccess,
    isError: signupMutation.isError,
    reset: signupMutation.reset,
  };
};