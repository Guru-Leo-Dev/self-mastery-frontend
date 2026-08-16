import apiClient from '@/services/apiClient'
import type { ApiResponse } from '@/types/api'
import type { AnalyticsSummary, HabitAnalytics, MoodTrendPoint, DecisionAnalytics } from './types'

export const analyticsApi = {
  getSummary: async (): Promise<AnalyticsSummary> => {
    const res = await apiClient.get<ApiResponse<AnalyticsSummary>>('/analytics/summary')
    return res.data.data
  },
  getHabitAnalytics: async (): Promise<HabitAnalytics[]> => {
    const res = await apiClient.get<ApiResponse<HabitAnalytics[]>>('/analytics/habits')
    return res.data.data
  },
  getMoodTrend: async (days = 30): Promise<MoodTrendPoint[]> => {
    const res = await apiClient.get<ApiResponse<MoodTrendPoint[]>>('/analytics/mood-trend', { params: { days } })
    return res.data.data
  },
  getDecisionAnalytics: async (): Promise<DecisionAnalytics> => {
    const res = await apiClient.get<ApiResponse<DecisionAnalytics>>('/analytics/decisions')
    return res.data.data
  },
}
