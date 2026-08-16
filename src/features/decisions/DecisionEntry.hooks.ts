import { createCrudQueries } from '@/services/createCrudQueries'
import { decisionEntryApi } from './DecisionEntry.api'
import type { DecisionEntryRequest, DecisionEntryResponse } from './DecisionEntry.types'

export const decisionEntryQueries = createCrudQueries<DecisionEntryResponse, DecisionEntryRequest>(
  'decisions',
  decisionEntryApi
)
