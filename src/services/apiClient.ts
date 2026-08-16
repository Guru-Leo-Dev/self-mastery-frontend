import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { env } from '@/lib/env'
import { useAuthStore } from '@/store/authStore'
import { ApiError, type ApiErrorShape, type ApiResponse } from '@/types/api'
import type { AuthResponse } from '@/types/auth'

const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
})

// Attach the current access token to every outgoing request.
apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`)
  }
  return config
})

type RetryableConfig = InternalAxiosRequestConfig & { _retry?: boolean }

let refreshPromise: Promise<string> | null = null

/**
 * Exchanges the stored refresh token for a new access/refresh token pair.
 * Concurrent 401s share a single in-flight refresh request instead of each
 * firing their own (which would race and revoke each other's tokens, since
 * the backend rotates refresh tokens on every use).
 */
async function refreshAccessToken(): Promise<string> {
  const { refreshToken, setSession, clearSession } = useAuthStore.getState()

  if (!refreshToken) {
    clearSession()
    throw new Error('No refresh token available')
  }

  if (!refreshPromise) {
    refreshPromise = axios
      .post<ApiResponse<AuthResponse>>(`${env.apiBaseUrl}/auth/refresh`, { refreshToken })
      .then((res) => {
        setSession(res.data.data)
        return res.data.data.accessToken
      })
      .catch((err) => {
        clearSession()
        throw err
      })
      .finally(() => {
        refreshPromise = null
      })
  }

  return refreshPromise
}

// On a 401, attempt exactly one silent refresh-and-retry before giving up.
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiErrorShape>) => {
    const originalRequest = error.config as RetryableConfig | undefined
    const isAuthEndpoint = originalRequest?.url?.includes('/auth/')

    if (error.response?.status === 401 && originalRequest && !originalRequest._retry && !isAuthEndpoint) {
      originalRequest._retry = true
      try {
        const newToken = await refreshAccessToken()
        originalRequest.headers.set('Authorization', `Bearer ${newToken}`)
        return apiClient(originalRequest)
      } catch {
        window.location.assign('/login')
        return Promise.reject(error)
      }
    }

    if (error.response?.data) {
      return Promise.reject(new ApiError(error.response.data))
    }

    return Promise.reject(
      new ApiError({
        success: false,
        message: error.message || 'Network error. Please check your connection.',
        status: error.response?.status ?? 0,
        path: originalRequest?.url ?? '',
        timestamp: new Date().toISOString(),
      })
    )
  }
)

export default apiClient
