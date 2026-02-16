import apiClient from './api'
import { UserRegister, UserLogin, AuthToken, User } from '@/types'

export const authService = {
  // Register new user
  register: async (userData: UserRegister): Promise<User> => {
    const response = await apiClient.post<User>('/api/v1/auth/register', userData)
    return response.data
  },

  // Login user
  login: async (credentials: UserLogin): Promise<AuthToken> => {
    const response = await apiClient.post<AuthToken>('/api/v1/auth/login', credentials)
    const { access_token } = response.data
    
    // Store token in localStorage
    localStorage.setItem('access_token', access_token)
    
    return response.data
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('access_token')
  },

  // Get current user
  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get<User>('/api/v1/auth/me')
    return response.data
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('access_token')
  },
}
