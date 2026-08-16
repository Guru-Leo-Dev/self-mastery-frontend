import { createCrudQueries } from '@/services/createCrudQueries'
import { createHabitLogApi } from './HabitLog.api'
import type { HabitLogRequest, HabitLogResponse } from './HabitLog.types'

export function createHabitLogQueries(habitId: string) {
  return createCrudQueries<HabitLogResponse, HabitLogRequest>(
    `habit-logs-${habitId}`,
    createHabitLogApi(habitId)
  )
}
