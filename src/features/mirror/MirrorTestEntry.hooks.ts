import { createCrudQueries } from '@/services/createCrudQueries'
import { mirrorTestEntryApi } from './MirrorTestEntry.api'
import type { MirrorTestEntryRequest, MirrorTestEntryResponse } from './MirrorTestEntry.types'

export const mirrorTestEntryQueries = createCrudQueries<MirrorTestEntryResponse, MirrorTestEntryRequest>(
  'mirror-test-entries',
  mirrorTestEntryApi
)
