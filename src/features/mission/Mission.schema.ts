import { z } from 'zod'

export const missionSchema = z.object({
  statement: z.string().min(1, 'Statement is required').max(2000),
  visionStatement: z.string().max(2000).optional().or(z.literal('')),
})

export type MissionFormValues = z.infer<typeof missionSchema>
