import { createCrudApi } from '@/services/createCrudApi'
import type { HabitLogRequest, HabitLogResponse } from './HabitLog.types'

/**
 * The backend nests logs under a habit: /api/habits/{habitId}/logs.
 * Build a fresh CRUD client scoped to that habit's path rather than a single
 * module-wide instance, since the base path depends on which habit is open.
 */
export function createHabitLogApi(habitId: string) {
  return createCrudApi<HabitLogResponse, HabitLogRequest>(`/habits/${habitId}/logs`)
}
