import { z } from 'zod'

export const lifeEventSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  eventDate: z.string().min(1, 'Date is required'),
  category: z.string().min(1),
  importanceLevel: z.number({ message: 'Required' }).min(1).max(5),
  description: z.string().max(2000).optional().or(z.literal('')),
})

export type LifeEventFormValues = z.infer<typeof lifeEventSchema>
