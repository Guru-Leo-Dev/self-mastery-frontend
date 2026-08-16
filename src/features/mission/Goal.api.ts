import { createCrudApi } from '@/services/createCrudApi'
import type { GoalRequest, GoalResponse } from './Goal.types'

export const goalApi = createCrudApi<GoalResponse, GoalRequest>('/mission/goals')
