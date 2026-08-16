export interface HabitRequest {
  name: string
  frequency: string
  targetCount: number
  active?: boolean
  description?: string
}

export interface HabitResponse {
  id: string
  userId: string
  name: string | null
  frequency: string | null
  targetCount: number | null
  active: boolean | null
  description: string | null
  version: number
  createdAt: string
  updatedAt: string
}
