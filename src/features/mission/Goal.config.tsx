import { format } from 'date-fns'
import { Flag } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { FieldConfig } from '@/types/form'
import type { ColumnConfig } from '@/types/table'
import type { GoalRequest, GoalResponse } from './Goal.types'

export const goalIcon = Flag

export const goalFields: FieldConfig[] = [
  {
    name: 'title',
    label: 'Title',
    type: 'text',
    required: true,
    fullWidth: true,
  },
  {
    name: 'status',
    label: 'Status',
    type: 'select',
    required: true,
    options: [{ label: 'Not Started', value: 'NOT_STARTED' }, { label: 'In Progress', value: 'IN_PROGRESS' }, { label: 'Completed', value: 'COMPLETED' }, { label: 'Abandoned', value: 'ABANDONED' }],
  },
  {
    name: 'targetDate',
    label: 'Target Date',
    type: 'date',
  },
  {
    name: 'progressPercent',
    label: 'Progress (%)',
    type: 'number',
    min: 0,
    max: 100,
  },
  {
    name: 'description',
    label: 'Description',
    type: 'textarea',
    fullWidth: true,
  }
]

export const goalEmptyDefaults: GoalRequest = {
  title: '',
  status: 'NOT_STARTED',
  targetDate: '',
  progressPercent: 0,
  description: ''
}

export function goalToFormValues(item: GoalResponse): GoalRequest {
  return {
  title: (item.title ?? '') as never,
  status: (item.status ?? 'NOT_STARTED') as never,
  targetDate: (item.targetDate ?? '') as never,
  progressPercent: item.progressPercent ?? undefined as never,
  description: (item.description ?? '') as never,
  }
}

const statusLabels: Record<string, string> = { 'NOT_STARTED': 'Not Started', 'IN_PROGRESS': 'In Progress', 'COMPLETED': 'Completed', 'ABANDONED': 'Abandoned' }

export const goalColumns: ColumnConfig<GoalResponse>[] = [
  {
    key: 'title',
    header: 'Title',
    render: (item) => {const v = item.title as string | null; return v ? (v.length > 60 ? v.slice(0, 60) + "\u2026" : v) : "\u2014"},
  },
  {
    key: 'status',
    header: 'Status',
    render: (item) => <Badge>{statusLabels[item.status as string] ?? item.status}</Badge>,
  },
  {
    key: 'targetDate',
    header: 'Target Date',
    render: (item) => item.targetDate ? format(new Date(item.targetDate), "MMM d, yyyy") : "\u2014",
  },
  {
    key: 'progressPercent',
    header: 'Progress (%)',
    render: (item) => item.progressPercent ?? "\u2014",
  },
  {
    key: 'createdAt',
    header: 'Created',
    render: (item) => format(new Date(item.createdAt), "MMM d, yyyy"),
  }
]
