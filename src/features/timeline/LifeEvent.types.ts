export interface LifeEventRequest {
  title: string
  eventDate: string
  category: string
  importanceLevel: number
  description?: string
}

export interface LifeEventResponse {
  id: string
  userId: string
  title: string | null
  eventDate: string | null
  category: string | null
  importanceLevel: number | null
  description: string | null
  version: number
  createdAt: string
  updatedAt: string
}
