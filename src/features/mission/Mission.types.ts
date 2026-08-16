export interface MissionRequest {
  statement: string
  visionStatement?: string
}

export interface MissionResponse {
  id: string
  userId: string
  statement: string | null
  visionStatement: string | null
  version: number
  createdAt: string
  updatedAt: string
}
