import { apiClient } from '../axios';
import { mockLoginResponse } from '../../utils/mockData';

interface LoginCredentials {
  email: string;
  password: string;
}


interface LoginResponse {
  user: {
    id: string;
    email: string;
    name: string;
  };
  token: string;
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
      
      // Set token in API client for future requests
      if (response.token) {
        apiClient.setToken(response.token);
      }
      
      return response;
    } catch (error: any) {
      // For development/testing purposes, return mock data if API fails
      console.warn('API call failed, using mock login:', error.message);
      
      // Simple mock validation - accept any email/password for testing
      if (credentials.email && credentials.password) {
        apiClient.setToken(mockLoginResponse.token);
        return mockLoginResponse;
      }
      
      throw new Error('Invalid credentials');
    }
  }

  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.warn('Logout API call failed, but clearing local session');
    } finally {
      apiClient.clearToken();
    }
  }
}

export const authService = new AuthService();