import { createCrudApi } from '@/services/createCrudApi'
import type { DailyReflectionRequest, DailyReflectionResponse } from './DailyReflection.types'

export const dailyReflectionApi = createCrudApi<DailyReflectionResponse, DailyReflectionRequest>('/reflections')
