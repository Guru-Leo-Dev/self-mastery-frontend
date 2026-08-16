import { z } from 'zod'

export const constitutionPrincipleSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().min(1, 'Description is required').max(2000),
  priority: z.number({ message: 'Priority is required' }).min(1).max(100),
})

export type ConstitutionPrincipleFormValues = z.infer<typeof constitutionPrincipleSchema>
