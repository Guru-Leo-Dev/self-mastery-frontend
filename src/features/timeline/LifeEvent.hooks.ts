import { createCrudQueries } from '@/services/createCrudQueries'
import { lifeEventApi } from './LifeEvent.api'
import type { LifeEventRequest, LifeEventResponse } from './LifeEvent.types'

export const lifeEventQueries = createCrudQueries<LifeEventResponse, LifeEventRequest>(
  'life-events',
  lifeEventApi
)
