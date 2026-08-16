import { format } from 'date-fns'
import { Repeat } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { FieldConfig } from '@/types/form'
import type { ColumnConfig } from '@/types/table'
import type { HabitRequest, HabitResponse } from './Habit.types'

export const habitIcon = Repeat

export const habitFields: FieldConfig[] = [
  {
    name: 'name',
    label: 'Name',
    type: 'text',
    required: true,
    fullWidth: true,
  },
  {
    name: 'frequency',
    label: 'Frequency',
    type: 'select',
    required: true,
    options: [{ label: 'Daily', value: 'DAILY' }, { label: 'Weekly', value: 'WEEKLY' }, { label: 'Monthly', value: 'MONTHLY' }],
  },
  {
    name: 'targetCount',
    label: 'Target Count',
    type: 'number',
    required: true,
    min: 1,
  },
  {
    name: 'active',
    label: 'Active',
    type: 'checkbox',
  },
  {
    name: 'description',
    label: 'Description',
    type: 'textarea',
    fullWidth: true,
  }
]

export const habitEmptyDefaults: HabitRequest = {
  name: '',
  frequency: 'DAILY',
  targetCount: 1,
  active: true,
  description: ''
}

export function habitToFormValues(item: HabitResponse): HabitRequest {
  return {
  name: (item.name ?? '') as never,
  frequency: (item.frequency ?? 'DAILY') as never,
  targetCount: item.targetCount ?? undefined as never,
  active: (item.active ?? true) as never,
  description: (item.description ?? '') as never,
  }
}

const frequencyLabels: Record<string, string> = { 'DAILY': 'Daily', 'WEEKLY': 'Weekly', 'MONTHLY': 'Monthly' }

export const habitColumns: ColumnConfig<HabitResponse>[] = [
  {
    key: 'name',
    header: 'Name',
    render: (item) => {const v = item.name as string | null; return v ? (v.length > 60 ? v.slice(0, 60) + "\u2026" : v) : "\u2014"},
  },
  {
    key: 'frequency',
    header: 'Frequency',
    render: (item) => <Badge>{frequencyLabels[item.frequency as string] ?? item.frequency}</Badge>,
  },
  {
    key: 'targetCount',
    header: 'Target Count',
    render: (item) => item.targetCount ?? "\u2014",
  },
  {
    key: 'active',
    header: 'Active',
    render: (item) => item.active ? <Badge variant="success">Yes</Badge> : <Badge variant="secondary">No</Badge>,
  },
  {
    key: 'createdAt',
    header: 'Created',
    render: (item) => format(new Date(item.createdAt), "MMM d, yyyy"),
  }
]
