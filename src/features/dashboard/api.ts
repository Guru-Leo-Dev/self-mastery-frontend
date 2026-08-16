import apiClient from '@/services/apiClient'
import type { ApiResponse } from '@/types/api'
import type { DashboardResponse } from './types'

export const dashboardApi = {
  get: async (): Promise<DashboardResponse> => {
    const res = await apiClient.get<ApiResponse<DashboardResponse>>('/dashboard')
    return res.data.data
  },
}
