export interface JournalEntryRequest {
  title: string
  entryDate: string
  mood?: string
  content: string
}

export interface JournalEntryResponse {
  id: string
  userId: string
  title: string | null
  entryDate: string | null
  mood: string | null
  content: string | null
  version: number
  createdAt: string
  updatedAt: string
}
