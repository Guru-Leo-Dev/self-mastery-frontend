import { format } from 'date-fns'
import { Target } from 'lucide-react'
import type { FieldConfig } from '@/types/form'
import type { ColumnConfig } from '@/types/table'
import type { MissionRequest, MissionResponse } from './Mission.types'

export const missionIcon = Target

export const missionFields: FieldConfig[] = [
  {
    name: 'statement',
    label: 'Mission Statement',
    type: 'textarea',
    required: true,
    fullWidth: true,
  },
  {
    name: 'visionStatement',
    label: 'Vision Statement',
    type: 'textarea',
    fullWidth: true,
  }
]

export const missionEmptyDefaults: MissionRequest = {
  statement: '',
  visionStatement: ''
}

export function missionToFormValues(item: MissionResponse): MissionRequest {
  return {
  statement: (item.statement ?? '') as never,
  visionStatement: (item.visionStatement ?? '') as never,
  }
}



export const missionColumns: ColumnConfig<MissionResponse>[] = [
  {
    key: 'statement',
    header: 'Mission Statement',
    render: (item) => {const v = item.statement as string | null; return v ? (v.length > 60 ? v.slice(0, 60) + "\u2026" : v) : "\u2014"},
  },
  {
    key: 'createdAt',
    header: 'Created',
    render: (item) => format(new Date(item.createdAt), "MMM d, yyyy"),
  }
]
