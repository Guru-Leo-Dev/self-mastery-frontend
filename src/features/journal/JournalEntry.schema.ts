import { z } from 'zod'

export const journalEntrySchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  entryDate: z.string().min(1, 'Date is required'),
  mood: z.string().max(50).optional().or(z.literal('')),
  content: z.string().min(1, 'Content is required').max(10000),
})

export type JournalEntryFormValues = z.infer<typeof journalEntrySchema>
