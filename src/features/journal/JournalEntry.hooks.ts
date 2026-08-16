import { createCrudQueries } from '@/services/createCrudQueries'
import { journalEntryApi } from './JournalEntry.api'
import type { JournalEntryRequest, JournalEntryResponse } from './JournalEntry.types'

export const journalEntryQueries = createCrudQueries<JournalEntryResponse, JournalEntryRequest>(
  'journal-entries',
  journalEntryApi
)
