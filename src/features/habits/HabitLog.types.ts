export interface HabitLogRequest {
  logDate: string
  completed: boolean
  notes?: string
}

export interface HabitLogResponse {
  id: string
  userId: string
  habitId: string
  logDate: string
  completed: boolean
  notes: string | null
  version: number
  createdAt: string
  updatedAt: string
}
