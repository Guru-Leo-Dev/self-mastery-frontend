export interface MirrorTestEntryRequest {
  testDate: string
  physicalScore: number
  mentalScore: number
  relationshipsScore: number
  careerScore: number
  financialScore: number
  spiritualScore: number
  notes?: string
}

export interface MirrorTestEntryResponse {
  id: string
  userId: string
  testDate: string | null
  physicalScore: number | null
  mentalScore: number | null
  relationshipsScore: number | null
  careerScore: number | null
  financialScore: number | null
  spiritualScore: number | null
  notes: string | null
  version: number
  createdAt: string
  updatedAt: string
}
