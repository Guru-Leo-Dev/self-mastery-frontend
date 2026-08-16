import { useQuery } from '@tanstack/react-query'
import { analyticsApi } from './api'

export function useAnalyticsSummary() {
  return useQuery({ queryKey: ['analytics', 'summary'], queryFn: analyticsApi.getSummary })
}

export function useMoodTrend(days = 30) {
  return useQuery({ queryKey: ['analytics', 'mood-trend', days], queryFn: () => analyticsApi.getMoodTrend(days) })
}
