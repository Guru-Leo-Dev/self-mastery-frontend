import { format } from 'date-fns'
import { Sparkles } from 'lucide-react'
import type { FieldConfig } from '@/types/form'
import type { ColumnConfig } from '@/types/table'
import type { MirrorTestEntryRequest, MirrorTestEntryResponse } from './MirrorTestEntry.types'

export const mirrorTestEntryIcon = Sparkles

export const mirrorTestEntryFields: FieldConfig[] = [
  {
    name: 'testDate',
    label: 'Date',
    type: 'date',
    required: true,
  },
  {
    name: 'physicalScore',
    label: 'Physical (1-10)',
    type: 'number',
    required: true,
    min: 1,
    max: 10,
  },
  {
    name: 'mentalScore',
    label: 'Mental (1-10)',
    type: 'number',
    required: true,
    min: 1,
    max: 10,
  },
  {
    name: 'relationshipsScore',
    label: 'Relationships (1-10)',
    type: 'number',
    required: true,
    min: 1,
    max: 10,
  },
  {
    name: 'careerScore',
    label: 'Career (1-10)',
    type: 'number',
    required: true,
    min: 1,
    max: 10,
  },
  {
    name: 'financialScore',
    label: 'Financial (1-10)',
    type: 'number',
    required: true,
    min: 1,
    max: 10,
  },
  {
    name: 'spiritualScore',
    label: 'Spiritual (1-10)',
    type: 'number',
    required: true,
    min: 1,
    max: 10,
  },
  {
    name: 'notes',
    label: 'Notes',
    type: 'textarea',
    fullWidth: true,
  }
]

export const mirrorTestEntryEmptyDefaults: MirrorTestEntryRequest = {
  testDate: '',
  physicalScore: 5,
  mentalScore: 5,
  relationshipsScore: 5,
  careerScore: 5,
  financialScore: 5,
  spiritualScore: 5,
  notes: ''
}

export function mirrorTestEntryToFormValues(item: MirrorTestEntryResponse): MirrorTestEntryRequest {
  return {
  testDate: (item.testDate ?? '') as never,
  physicalScore: item.physicalScore ?? undefined as never,
  mentalScore: item.mentalScore ?? undefined as never,
  relationshipsScore: item.relationshipsScore ?? undefined as never,
  careerScore: item.careerScore ?? undefined as never,
  financialScore: item.financialScore ?? undefined as never,
  spiritualScore: item.spiritualScore ?? undefined as never,
  notes: (item.notes ?? '') as never,
  }
}



export const mirrorTestEntryColumns: ColumnConfig<MirrorTestEntryResponse>[] = [
  {
    key: 'testDate',
    header: 'Date',
    render: (item) => item.testDate ? format(new Date(item.testDate), "MMM d, yyyy") : "\u2014",
  },
  {
    key: 'physicalScore',
    header: 'Physical (1-10)',
    render: (item) => item.physicalScore ?? "\u2014",
  },
  {
    key: 'mentalScore',
    header: 'Mental (1-10)',
    render: (item) => item.mentalScore ?? "\u2014",
  },
  {
    key: 'relationshipsScore',
    header: 'Relationships (1-10)',
    render: (item) => item.relationshipsScore ?? "\u2014",
  },
  {
    key: 'createdAt',
    header: 'Created',
    render: (item) => format(new Date(item.createdAt), "MMM d, yyyy"),
  }
]
