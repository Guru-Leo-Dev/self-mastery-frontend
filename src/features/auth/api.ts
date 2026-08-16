import apiClient from '@/services/apiClient'
import type { ApiResponse } from '@/types/api'
import type {
  AuthResponse,
  ChangePasswordPayload,
  LoginPayload,
  RegisterPayload,
  UpdateProfilePayload,
  User,
} from '@/types/auth'

export const authApi = {
  register: async (payload: RegisterPayload) => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/auth/register', payload)
    return res.data.data
  },

  login: async (payload: LoginPayload) => {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/auth/login', payload)
    return res.data.data
  },

  logout: async (refreshToken: string) => {
    await apiClient.post('/auth/logout', { refreshToken })
  },

  logoutAll: async () => {
    await apiClient.post('/auth/logout-all')
  },

  verifyEmail: async (token: string) => {
    await apiClient.post('/auth/verify-email', { token })
  },

  resendVerification: async (email: string) => {
    await apiClient.post('/auth/resend-verification', { email })
  },

  forgotPassword: async (email: string) => {
    await apiClient.post('/auth/forgot-password', { email })
  },

  resetPassword: async (token: string, newPassword: string) => {
    await apiClient.post('/auth/reset-password', { token, newPassword })
  },

  getCurrentUser: async () => {
    const res = await apiClient.get<ApiResponse<User>>('/users/me')
    return res.data.data
  },

  updateProfile: async (payload: UpdateProfilePayload) => {
    const res = await apiClient.patch<ApiResponse<User>>('/users/me', payload)
    return res.data.data
  },

  changePassword: async (payload: ChangePasswordPayload) => {
    await apiClient.post('/users/me/change-password', payload)
  },
}
