import { format } from 'date-fns'
import { BookOpen } from 'lucide-react'
import type { FieldConfig } from '@/types/form'
import type { ColumnConfig } from '@/types/table'
import type { JournalEntryRequest, JournalEntryResponse } from './JournalEntry.types'

export const journalEntryIcon = BookOpen

export const journalEntryFields: FieldConfig[] = [
  {
    name: 'title',
    label: 'Title',
    type: 'text',
    required: true,
    fullWidth: true,
  },
  {
    name: 'entryDate',
    label: 'Date',
    type: 'date',
    required: true,
  },
  {
    name: 'mood',
    label: 'Mood',
    type: 'text',
    placeholder: 'e.g. content, energized',
  },
  {
    name: 'content',
    label: 'Content',
    type: 'textarea',
    required: true,
    fullWidth: true,
  }
]

export const journalEntryEmptyDefaults: JournalEntryRequest = {
  title: '',
  entryDate: '',
  mood: '',
  content: ''
}

export function journalEntryToFormValues(item: JournalEntryResponse): JournalEntryRequest {
  return {
  title: (item.title ?? '') as never,
  entryDate: (item.entryDate ?? '') as never,
  mood: (item.mood ?? '') as never,
  content: (item.content ?? '') as never,
  }
}



export const journalEntryColumns: ColumnConfig<JournalEntryResponse>[] = [
  {
    key: 'title',
    header: 'Title',
    render: (item) => {const v = item.title as string | null; return v ? (v.length > 60 ? v.slice(0, 60) + "\u2026" : v) : "\u2014"},
  },
  {
    key: 'entryDate',
    header: 'Date',
    render: (item) => item.entryDate ? format(new Date(item.entryDate), "MMM d, yyyy") : "\u2014",
  },
  {
    key: 'mood',
    header: 'Mood',
    render: (item) => {const v = item.mood as string | null; return v ? (v.length > 60 ? v.slice(0, 60) + "\u2026" : v) : "\u2014"},
  },
  {
    key: 'createdAt',
    header: 'Created',
    render: (item) => format(new Date(item.createdAt), "MMM d, yyyy"),
  }
]
