import { z } from 'zod'

export const wisdomEntrySchema = z.object({
  content: z.string().min(1, 'Content is required').max(2000),
  source: z.string().max(200).optional().or(z.literal('')),
  category: z.string().max(100).optional().or(z.literal('')),
  favorite: z.boolean(),
  personalNote: z.string().max(1000).optional().or(z.literal('')),
})

export type WisdomEntryFormValues = z.infer<typeof wisdomEntrySchema>
