import { createCrudQueries } from '@/services/createCrudQueries'
import { missionApi } from './Mission.api'
import type { MissionRequest, MissionResponse } from './Mission.types'

export const missionQueries = createCrudQueries<MissionResponse, MissionRequest>(
  'missions',
  missionApi
)
