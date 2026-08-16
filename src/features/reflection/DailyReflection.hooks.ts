import { createCrudQueries } from '@/services/createCrudQueries'
import { dailyReflectionApi } from './DailyReflection.api'
import type { DailyReflectionRequest, DailyReflectionResponse } from './DailyReflection.types'

export const dailyReflectionQueries = createCrudQueries<DailyReflectionResponse, DailyReflectionRequest>(
  'reflections',
  dailyReflectionApi
)
