import { z } from 'zod'

export const habitLogSchema = z.object({
  logDate: z.string().min(1, 'Date is required'),
  completed: z.boolean(),
  notes: z.string().max(500).optional().or(z.literal('')),
})

export type HabitLogFormValues = z.infer<typeof habitLogSchema>
