import { createCrudApi } from '@/services/createCrudApi'
import type { DecisionEntryRequest, DecisionEntryResponse } from './DecisionEntry.types'

export const decisionEntryApi = createCrudApi<DecisionEntryResponse, DecisionEntryRequest>('/decisions')
