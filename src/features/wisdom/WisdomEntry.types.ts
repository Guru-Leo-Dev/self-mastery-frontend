export interface WisdomEntryRequest {
  content: string
  source?: string
  category?: string
  favorite?: boolean
  personalNote?: string
}

export interface WisdomEntryResponse {
  id: string
  userId: string
  content: string | null
  source: string | null
  category: string | null
  favorite: boolean | null
  personalNote: string | null
  version: number
  createdAt: string
  updatedAt: string
}
