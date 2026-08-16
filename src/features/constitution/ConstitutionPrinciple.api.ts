import { createCrudApi } from '@/services/createCrudApi'
import type { ConstitutionPrincipleRequest, ConstitutionPrincipleResponse } from './ConstitutionPrinciple.types'

export const constitutionPrincipleApi = createCrudApi<ConstitutionPrincipleResponse, ConstitutionPrincipleRequest>('/constitution/principles')
