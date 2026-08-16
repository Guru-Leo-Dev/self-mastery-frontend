import { z } from 'zod'

export const mirrorTestEntrySchema = z.object({
  testDate: z.string().min(1, 'Date is required'),
  physicalScore: z.number({ message: 'Required' }).min(1).max(10),
  mentalScore: z.number({ message: 'Required' }).min(1).max(10),
  relationshipsScore: z.number({ message: 'Required' }).min(1).max(10),
  careerScore: z.number({ message: 'Required' }).min(1).max(10),
  financialScore: z.number({ message: 'Required' }).min(1).max(10),
  spiritualScore: z.number({ message: 'Required' }).min(1).max(10),
  notes: z.string().max(2000).optional().or(z.literal('')),
})

export type MirrorTestEntryFormValues = z.infer<typeof mirrorTestEntrySchema>
