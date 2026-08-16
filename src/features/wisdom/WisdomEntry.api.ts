import { createCrudApi } from '@/services/createCrudApi'
import type { WisdomEntryRequest, WisdomEntryResponse } from './WisdomEntry.types'

export const wisdomEntryApi = createCrudApi<WisdomEntryResponse, WisdomEntryRequest>('/wisdom/entries')
