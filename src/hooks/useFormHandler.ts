import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FormikHelpers } from 'formik';
import { RootState, AppDispatch } from '../redux/store';
import { loginUser, clearError } from '../redux/slices/authSlice';
import { LoginFormValues } from '../utils/validationSchemas';

interface AuthState {
  user: any;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

export const useAuthForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  const authState = useSelector((state: RootState) => state.auth) as AuthState;

  const handleLogin = useCallback(
    async (
      values: LoginFormValues,
      { setSubmitting, setFieldError }: FormikHelpers<LoginFormValues>
    ) => {
      try {
        // Clear any previous errors
        dispatch(clearError());
        
        // Attempt login
        await dispatch(loginUser({
          email: values.email.toLowerCase().trim(),
          password: values.password,
        })).unwrap();
        
        // Success - navigation will be handled by the navigation container
      } catch (error: any) {
        // Handle specific error types
        if (error?.message?.includes('email')) {
          setFieldError('email', 'Invalid email address');
        } else if (error?.message?.includes('password')) {
          setFieldError('password', 'Invalid password');
        } else if (error?.message?.includes('credentials')) {
          setFieldError('email', 'Invalid email or password');
          setFieldError('password', 'Invalid email or password');
        }
        // Generic errors will be handled by Redux state
      } finally {
        setSubmitting(false);
      }
    },
    [dispatch]
  );

  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    authState,
    handleLogin,
    clearAuthError,
    isLoading: authState.isLoading,
    error: authState.error,
  };
};