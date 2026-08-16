import { z } from 'zod'

export const goalSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  status: z.string().min(1),
  targetDate: z.string().optional().or(z.literal('')),
  progressPercent: z.number().min(0).max(100),
  description: z.string().max(2000).optional().or(z.literal('')),
})

export type GoalFormValues = z.infer<typeof goalSchema>
