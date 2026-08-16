import { createCrudQueries } from '@/services/createCrudQueries'
import { wisdomEntryApi } from './WisdomEntry.api'
import type { WisdomEntryRequest, WisdomEntryResponse } from './WisdomEntry.types'

export const wisdomEntryQueries = createCrudQueries<WisdomEntryResponse, WisdomEntryRequest>(
  'wisdom-entries',
  wisdomEntryApi
)
