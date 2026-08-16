import { format } from 'date-fns'
import { Sunrise } from 'lucide-react'
import type { FieldConfig } from '@/types/form'
import type { ColumnConfig } from '@/types/table'
import type { DailyReflectionRequest, DailyReflectionResponse } from './DailyReflection.types'

export const dailyReflectionIcon = Sunrise

export const dailyReflectionFields: FieldConfig[] = [
  {
    name: 'reflectionDate',
    label: 'Date',
    type: 'date',
    required: true,
  },
  {
    name: 'moodRating',
    label: 'Mood (1-10)',
    type: 'number',
    required: true,
    min: 1,
    max: 10,
  },
  {
    name: 'gratitude',
    label: 'Gratitude',
    type: 'textarea',
    fullWidth: true,
  },
  {
    name: 'wins',
    label: 'Wins',
    type: 'textarea',
    fullWidth: true,
  },
  {
    name: 'challenges',
    label: 'Challenges',
    type: 'textarea',
    fullWidth: true,
  },
  {
    name: 'tomorrowFocus',
    label: 'Tomorrow\'s Focus',
    type: 'textarea',
    fullWidth: true,
  }
]

export const dailyReflectionEmptyDefaults: DailyReflectionRequest = {
  reflectionDate: '',
  moodRating: 5,
  gratitude: '',
  wins: '',
  challenges: '',
  tomorrowFocus: ''
}

export function dailyReflectionToFormValues(item: DailyReflectionResponse): DailyReflectionRequest {
  return {
  reflectionDate: (item.reflectionDate ?? '') as never,
  moodRating: item.moodRating ?? undefined as never,
  gratitude: (item.gratitude ?? '') as never,
  wins: (item.wins ?? '') as never,
  challenges: (item.challenges ?? '') as never,
  tomorrowFocus: (item.tomorrowFocus ?? '') as never,
  }
}



export const dailyReflectionColumns: ColumnConfig<DailyReflectionResponse>[] = [
  {
    key: 'reflectionDate',
    header: 'Date',
    render: (item) => item.reflectionDate ? format(new Date(item.reflectionDate), "MMM d, yyyy") : "\u2014",
  },
  {
    key: 'moodRating',
    header: 'Mood (1-10)',
    render: (item) => item.moodRating ?? "\u2014",
  },
  {
    key: 'createdAt',
    header: 'Created',
    render: (item) => format(new Date(item.createdAt), "MMM d, yyyy"),
  }
]
