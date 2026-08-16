import { format } from 'date-fns'
import { Gem } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { FieldConfig } from '@/types/form'
import type { ColumnConfig } from '@/types/table'
import type { WisdomEntryRequest, WisdomEntryResponse } from './WisdomEntry.types'

export const wisdomEntryIcon = Gem

export const wisdomEntryFields: FieldConfig[] = [
  {
    name: 'content',
    label: 'Content',
    type: 'textarea',
    required: true,
    fullWidth: true,
  },
  {
    name: 'source',
    label: 'Source',
    type: 'text',
  },
  {
    name: 'category',
    label: 'Category',
    type: 'text',
  },
  {
    name: 'favorite',
    label: 'Mark as favorite',
    type: 'checkbox',
  },
  {
    name: 'personalNote',
    label: 'Personal Note',
    type: 'textarea',
    fullWidth: true,
  }
]

export const wisdomEntryEmptyDefaults: WisdomEntryRequest = {
  content: '',
  source: '',
  category: '',
  favorite: false,
  personalNote: ''
}

export function wisdomEntryToFormValues(item: WisdomEntryResponse): WisdomEntryRequest {
  return {
  content: (item.content ?? '') as never,
  source: (item.source ?? '') as never,
  category: (item.category ?? '') as never,
  favorite: (item.favorite ?? false) as never,
  personalNote: (item.personalNote ?? '') as never,
  }
}



export const wisdomEntryColumns: ColumnConfig<WisdomEntryResponse>[] = [
  {
    key: 'content',
    header: 'Content',
    render: (item) => {const v = item.content as string | null; return v ? (v.length > 60 ? v.slice(0, 60) + "\u2026" : v) : "\u2014"},
  },
  {
    key: 'source',
    header: 'Source',
    render: (item) => {const v = item.source as string | null; return v ? (v.length > 60 ? v.slice(0, 60) + "\u2026" : v) : "\u2014"},
  },
  {
    key: 'category',
    header: 'Category',
    render: (item) => {const v = item.category as string | null; return v ? (v.length > 60 ? v.slice(0, 60) + "\u2026" : v) : "\u2014"},
  },
  {
    key: 'favorite',
    header: 'Mark as favorite',
    render: (item) => item.favorite ? <Badge variant="success">Yes</Badge> : <Badge variant="secondary">No</Badge>,
  },
  {
    key: 'createdAt',
    header: 'Created',
    render: (item) => format(new Date(item.createdAt), "MMM d, yyyy"),
  }
]
