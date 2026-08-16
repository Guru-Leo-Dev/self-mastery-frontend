import { format } from 'date-fns'
import { GitBranch } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { FieldConfig } from '@/types/form'
import type { ColumnConfig } from '@/types/table'
import type { DecisionEntryRequest, DecisionEntryResponse } from './DecisionEntry.types'

export const decisionEntryIcon = GitBranch

export const decisionEntryFields: FieldConfig[] = [
  {
    name: 'title',
    label: 'Title',
    type: 'text',
    required: true,
    fullWidth: true,
  },
  {
    name: 'decisionDate',
    label: 'Decision Date',
    type: 'date',
    required: true,
  },
  {
    name: 'confidenceLevel',
    label: 'Confidence (1-10)',
    type: 'number',
    required: true,
    min: 1,
    max: 10,
  },
  {
    name: 'status',
    label: 'Status',
    type: 'select',
    required: true,
    options: [{ label: 'Pending Review', value: 'PENDING_REVIEW' }, { label: 'Reviewed', value: 'REVIEWED' }],
  },
  {
    name: 'situation',
    label: 'Situation',
    type: 'textarea',
    fullWidth: true,
  },
  {
    name: 'optionsConsidered',
    label: 'Options Considered',
    type: 'textarea',
    fullWidth: true,
  },
  {
    name: 'chosenOption',
    label: 'Chosen Option',
    type: 'textarea',
    required: true,
    fullWidth: true,
  },
  {
    name: 'expectedOutcome',
    label: 'Expected Outcome',
    type: 'textarea',
    fullWidth: true,
  },
  {
    name: 'actualOutcome',
    label: 'Actual Outcome',
    type: 'textarea',
    fullWidth: true,
  },
  {
    name: 'reviewDate',
    label: 'Review Date',
    type: 'date',
  },
  {
    name: 'outcomeRating',
    label: 'Outcome Rating (1-10)',
    type: 'number',
    min: 1,
    max: 10,
  }
]

export const decisionEntryEmptyDefaults: DecisionEntryRequest = {
  title: '',
  decisionDate: '',
  confidenceLevel: 5,
  status: 'PENDING_REVIEW',
  situation: '',
  optionsConsidered: '',
  chosenOption: '',
  expectedOutcome: '',
  actualOutcome: '',
  reviewDate: '',
  outcomeRating: undefined
}

export function decisionEntryToFormValues(item: DecisionEntryResponse): DecisionEntryRequest {
  return {
  title: (item.title ?? '') as never,
  decisionDate: (item.decisionDate ?? '') as never,
  confidenceLevel: item.confidenceLevel ?? undefined as never,
  status: (item.status ?? 'PENDING_REVIEW') as never,
  situation: (item.situation ?? '') as never,
  optionsConsidered: (item.optionsConsidered ?? '') as never,
  chosenOption: (item.chosenOption ?? '') as never,
  expectedOutcome: (item.expectedOutcome ?? '') as never,
  actualOutcome: (item.actualOutcome ?? '') as never,
  reviewDate: (item.reviewDate ?? '') as never,
  outcomeRating: item.outcomeRating ?? undefined as never,
  }
}

const statusLabels: Record<string, string> = { 'PENDING_REVIEW': 'Pending Review', 'REVIEWED': 'Reviewed' }

export const decisionEntryColumns: ColumnConfig<DecisionEntryResponse>[] = [
  {
    key: 'title',
    header: 'Title',
    render: (item) => {const v = item.title as string | null; return v ? (v.length > 60 ? v.slice(0, 60) + "\u2026" : v) : "\u2014"},
  },
  {
    key: 'decisionDate',
    header: 'Decision Date',
    render: (item) => item.decisionDate ? format(new Date(item.decisionDate), "MMM d, yyyy") : "\u2014",
  },
  {
    key: 'confidenceLevel',
    header: 'Confidence (1-10)',
    render: (item) => item.confidenceLevel ?? "\u2014",
  },
  {
    key: 'status',
    header: 'Status',
    render: (item) => <Badge>{statusLabels[item.status as string] ?? item.status}</Badge>,
  },
  {
    key: 'createdAt',
    header: 'Created',
    render: (item) => format(new Date(item.createdAt), "MMM d, yyyy"),
  }
]
