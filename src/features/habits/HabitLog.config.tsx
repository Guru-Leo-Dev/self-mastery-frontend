import { format } from 'date-fns'
import { Badge } from '@/components/ui/badge'
import type { FieldConfig } from '@/types/form'
import type { ColumnConfig } from '@/types/table'
import type { HabitLogRequest, HabitLogResponse } from './HabitLog.types'

export const habitLogFields: FieldConfig[] = [
  { name: 'logDate', label: 'Date', type: 'date', required: true },
  { name: 'completed', label: 'Completed', type: 'checkbox' },
  { name: 'notes', label: 'Notes', type: 'textarea', fullWidth: true },
]

export const habitLogEmptyDefaults: HabitLogRequest = {
  logDate: '',
  completed: true,
  notes: '',
}

export function habitLogToFormValues(item: HabitLogResponse): HabitLogRequest {
  return {
    logDate: item.logDate,
    completed: item.completed,
    notes: item.notes ?? '',
  }
}

export const habitLogColumns: ColumnConfig<HabitLogResponse>[] = [
  {
    key: 'logDate',
    header: 'Date',
    render: (item) => format(new Date(item.logDate), 'MMM d, yyyy'),
  },
  {
    key: 'completed',
    header: 'Completed',
    render: (item) => (item.completed ? <Badge variant="success">Yes</Badge> : <Badge variant="secondary">No</Badge>),
  },
  {
    key: 'notes',
    header: 'Notes',
    render: (item) => {
      const v = item.notes
      return v ? (v.length > 60 ? v.slice(0, 60) + '\u2026' : v) : '\u2014'
    },
  },
]
