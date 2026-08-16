import { createCrudQueries } from '@/services/createCrudQueries'
import { goalApi } from './Goal.api'
import type { GoalRequest, GoalResponse } from './Goal.types'

export const goalQueries = createCrudQueries<GoalResponse, GoalRequest>(
  'goals',
  goalApi
)
