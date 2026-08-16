import { createCrudQueries } from '@/services/createCrudQueries'
import { habitApi } from './Habit.api'
import type { HabitRequest, HabitResponse } from './Habit.types'

export const habitQueries = createCrudQueries<HabitResponse, HabitRequest>(
  'habits',
  habitApi
)
