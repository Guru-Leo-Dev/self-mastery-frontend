import { z } from 'zod'

export const dailyReflectionSchema = z.object({
  reflectionDate: z.string().min(1, 'Date is required'),
  moodRating: z.number({ message: 'Mood rating is required' }).min(1).max(10),
  gratitude: z.string().max(2000).optional().or(z.literal('')),
  wins: z.string().max(2000).optional().or(z.literal('')),
  challenges: z.string().max(2000).optional().or(z.literal('')),
  tomorrowFocus: z.string().max(1000).optional().or(z.literal('')),
})

export type DailyReflectionFormValues = z.infer<typeof dailyReflectionSchema>
