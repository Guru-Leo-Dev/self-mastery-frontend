import { createCrudApi } from '@/services/createCrudApi'
import type { MirrorTestEntryRequest, MirrorTestEntryResponse } from './MirrorTestEntry.types'

export const mirrorTestEntryApi = createCrudApi<MirrorTestEntryResponse, MirrorTestEntryRequest>('/mirror-test/entries')
