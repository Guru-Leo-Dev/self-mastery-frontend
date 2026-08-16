import { createCrudApi } from '@/services/createCrudApi'
import type { JournalEntryRequest, JournalEntryResponse } from './JournalEntry.types'

export const journalEntryApi = createCrudApi<JournalEntryResponse, JournalEntryRequest>('/journal/entries')
