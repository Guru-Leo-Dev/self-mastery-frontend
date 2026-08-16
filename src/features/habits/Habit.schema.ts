import { z } from 'zod'

export const habitSchema = z.object({
  name: z.string().min(1, 'Name is required').max(150),
  frequency: z.string().min(1),
  targetCount: z.number({ message: 'Required' }).min(1),
  active: z.boolean(),
  description: z.string().max(1000).optional().or(z.literal('')),
})

export type HabitFormValues = z.infer<typeof habitSchema>
