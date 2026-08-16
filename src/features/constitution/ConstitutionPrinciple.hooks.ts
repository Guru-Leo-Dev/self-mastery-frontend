import { createCrudQueries } from '@/services/createCrudQueries'
import { constitutionPrincipleApi } from './ConstitutionPrinciple.api'
import type { ConstitutionPrincipleRequest, ConstitutionPrincipleResponse } from './ConstitutionPrinciple.types'

export const constitutionPrincipleQueries = createCrudQueries<ConstitutionPrincipleResponse, ConstitutionPrincipleRequest>(
  'constitution-principles',
  constitutionPrincipleApi
)
