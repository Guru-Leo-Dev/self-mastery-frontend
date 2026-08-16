export interface DecisionEntryRequest {
  title: string
  decisionDate: string
  confidenceLevel: number
  status: string
  situation?: string
  optionsConsidered?: string
  chosenOption: string
  expectedOutcome?: string
  actualOutcome?: string
  reviewDate?: string
  outcomeRating?: number
}

export interface DecisionEntryResponse {
  id: string
  userId: string
  title: string | null
  decisionDate: string | null
  confidenceLevel: number | null
  status: string | null
  situation: string | null
  optionsConsidered: string | null
  chosenOption: string | null
  expectedOutcome: string | null
  actualOutcome: string | null
  reviewDate: string | null
  outcomeRating: number | null
  version: number
  createdAt: string
  updatedAt: string
}
