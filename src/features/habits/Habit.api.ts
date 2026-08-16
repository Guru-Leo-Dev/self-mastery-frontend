import { createCrudApi } from '@/services/createCrudApi'
import type { HabitRequest, HabitResponse } from './Habit.types'

export const habitApi = createCrudApi<HabitResponse, HabitRequest>('/habits')
