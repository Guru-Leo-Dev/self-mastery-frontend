export interface GoalRequest {
  title: string
  status: string
  targetDate?: string
  progressPercent?: number
  description?: string
}

export interface GoalResponse {
  id: string
  userId: string
  title: string | null
  status: string | null
  targetDate: string | null
  progressPercent: number | null
  description: string | null
  version: number
  createdAt: string
  updatedAt: string
}
