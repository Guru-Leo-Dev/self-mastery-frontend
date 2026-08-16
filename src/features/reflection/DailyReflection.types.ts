export interface DailyReflectionRequest {
  reflectionDate: string
  moodRating: number
  gratitude?: string
  wins?: string
  challenges?: string
  tomorrowFocus?: string
}

export interface DailyReflectionResponse {
  id: string
  userId: string
  reflectionDate: string | null
  moodRating: number | null
  gratitude: string | null
  wins: string | null
  challenges: string | null
  tomorrowFocus: string | null
  version: number
  createdAt: string
  updatedAt: string
}
