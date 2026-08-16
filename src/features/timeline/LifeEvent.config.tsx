import { format } from 'date-fns'
import { History } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { FieldConfig } from '@/types/form'
import type { ColumnConfig } from '@/types/table'
import type { LifeEventRequest, LifeEventResponse } from './LifeEvent.types'

export const lifeEventIcon = History

export const lifeEventFields: FieldConfig[] = [
  {
    name: 'title',
    label: 'Title',
    type: 'text',
    required: true,
    fullWidth: true,
  },
  {
    name: 'eventDate',
    label: 'Date',
    type: 'date',
    required: true,
  },
  {
    name: 'category',
    label: 'Category',
    type: 'select',
    required: true,
    options: [{ label: 'Milestone', value: 'MILESTONE' }, { label: 'Achievement', value: 'ACHIEVEMENT' }, { label: 'Lesson', value: 'LESSON' }, { label: 'Challenge', value: 'CHALLENGE' }, { label: 'Relationship', value: 'RELATIONSHIP' }, { label: 'Career', value: 'CAREER' }, { label: 'Health', value: 'HEALTH' }, { label: 'Other', value: 'OTHER' }],
  },
  {
    name: 'importanceLevel',
    label: 'Importance (1-5)',
    type: 'number',
    required: true,
    min: 1,
    max: 5,
  },
  {
    name: 'description',
    label: 'Description',
    type: 'textarea',
    fullWidth: true,
  }
]

export const lifeEventEmptyDefaults: LifeEventRequest = {
  title: '',
  eventDate: '',
  category: 'MILESTONE',
  importanceLevel: 3,
  description: ''
}

export function lifeEventToFormValues(item: LifeEventResponse): LifeEventRequest {
  return {
  title: (item.title ?? '') as never,
  eventDate: (item.eventDate ?? '') as never,
  category: (item.category ?? 'MILESTONE') as never,
  importanceLevel: item.importanceLevel ?? undefined as never,
  description: (item.description ?? '') as never,
  }
}

const categoryLabels: Record<string, string> = { 'MILESTONE': 'Milestone', 'ACHIEVEMENT': 'Achievement', 'LESSON': 'Lesson', 'CHALLENGE': 'Challenge', 'RELATIONSHIP': 'Relationship', 'CAREER': 'Career', 'HEALTH': 'Health', 'OTHER': 'Other' }

export const lifeEventColumns: ColumnConfig<LifeEventResponse>[] = [
  {
    key: 'title',
    header: 'Title',
    render: (item) => {const v = item.title as string | null; return v ? (v.length > 60 ? v.slice(0, 60) + "\u2026" : v) : "\u2014"},
  },
  {
    key: 'eventDate',
    header: 'Date',
    render: (item) => item.eventDate ? format(new Date(item.eventDate), "MMM d, yyyy") : "\u2014",
  },
  {
    key: 'category',
    header: 'Category',
    render: (item) => <Badge>{categoryLabels[item.category as string] ?? item.category}</Badge>,
  },
  {
    key: 'importanceLevel',
    header: 'Importance (1-5)',
    render: (item) => item.importanceLevel ?? "\u2014",
  },
  {
    key: 'createdAt',
    header: 'Created',
    render: (item) => format(new Date(item.createdAt), "MMM d, yyyy"),
  }
]
