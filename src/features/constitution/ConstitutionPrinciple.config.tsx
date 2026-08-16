import { format } from 'date-fns'
import { ScrollText } from 'lucide-react'
import type { FieldConfig } from '@/types/form'
import type { ColumnConfig } from '@/types/table'
import type { ConstitutionPrincipleRequest, ConstitutionPrincipleResponse } from './ConstitutionPrinciple.types'

export const constitutionPrincipleIcon = ScrollText

export const constitutionPrincipleFields: FieldConfig[] = [
  {
    name: 'title',
    label: 'Title',
    type: 'text',
    required: true,
    fullWidth: true,
  },
  {
    name: 'description',
    label: 'Description',
    type: 'textarea',
    required: true,
    fullWidth: true,
  },
  {
    name: 'priority',
    label: 'Priority (1-100)',
    type: 'number',
    required: true,
    min: 1,
    max: 100,
  }
]

export const constitutionPrincipleEmptyDefaults: ConstitutionPrincipleRequest = {
  title: '',
  description: '',
  priority: 1
}

export function constitutionPrincipleToFormValues(item: ConstitutionPrincipleResponse): ConstitutionPrincipleRequest {
  return {
  title: (item.title ?? '') as never,
  description: (item.description ?? '') as never,
  priority: item.priority ?? undefined as never,
  }
}



export const constitutionPrincipleColumns: ColumnConfig<ConstitutionPrincipleResponse>[] = [
  {
    key: 'title',
    header: 'Title',
    render: (item) => {const v = item.title as string | null; return v ? (v.length > 60 ? v.slice(0, 60) + "\u2026" : v) : "\u2014"},
  },
  {
    key: 'priority',
    header: 'Priority (1-100)',
    render: (item) => item.priority ?? "\u2014",
  },
  {
    key: 'createdAt',
    header: 'Created',
    render: (item) => format(new Date(item.createdAt), "MMM d, yyyy"),
  }
]
