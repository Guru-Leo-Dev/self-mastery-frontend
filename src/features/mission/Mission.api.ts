import { createCrudApi } from '@/services/createCrudApi'
import type { MissionRequest, MissionResponse } from './Mission.types'

export const missionApi = createCrudApi<MissionResponse, MissionRequest>('/mission')
