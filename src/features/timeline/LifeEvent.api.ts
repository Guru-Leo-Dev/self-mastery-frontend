import { createCrudApi } from '@/services/createCrudApi'
import type { LifeEventRequest, LifeEventResponse } from './LifeEvent.types'

export const lifeEventApi = createCrudApi<LifeEventResponse, LifeEventRequest>('/timeline/events')
