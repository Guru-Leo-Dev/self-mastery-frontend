export interface ConstitutionPrincipleRequest {
  title: string
  description: string
  priority: number
}

export interface ConstitutionPrincipleResponse {
  id: string
  userId: string
  title: string | null
  description: string | null
  priority: number | null
  version: number
  createdAt: string
  updatedAt: string
}
