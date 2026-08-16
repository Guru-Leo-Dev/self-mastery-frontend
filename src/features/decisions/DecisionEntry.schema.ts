import { z } from 'zod'

export const decisionEntrySchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  decisionDate: z.string().min(1, 'Date is required'),
  confidenceLevel: z.number({ message: 'Required' }).min(1).max(10),
  status: z.string().min(1),
  situation: z.string().max(2000).optional().or(z.literal('')),
  optionsConsidered: z.string().max(2000).optional().or(z.literal('')),
  chosenOption: z.string().min(1, 'Required').max(1000),
  expectedOutcome: z.string().max(1000).optional().or(z.literal('')),
  actualOutcome: z.string().max(1000).optional().or(z.literal('')),
  reviewDate: z.string().optional().or(z.literal('')),
  outcomeRating: z.number().min(1).max(10).optional(),
})

export type DecisionEntryFormValues = z.infer<typeof decisionEntrySchema>
