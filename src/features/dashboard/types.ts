import type { DailyReflectionResponse } from '@/features/reflection/DailyReflection.types'
import type { HabitResponse } from '@/features/habits/Habit.types'
import type { DecisionEntryResponse } from '@/features/decisions/DecisionEntry.types'
import type { JournalEntryResponse } from '@/features/journal/JournalEntry.types'
import type { WisdomEntryResponse } from '@/features/wisdom/WisdomEntry.types'
import type { MirrorTestEntryResponse } from '@/features/mirror/MirrorTestEntry.types'

export interface HabitStatus {
  habit: HabitResponse
  completedToday: boolean
  currentStreak: number
}

export interface DashboardResponse {
  todayReflection: DailyReflectionResponse | null
  reflectedToday: boolean
  activeHabitsToday: HabitStatus[]
  upcomingDecisionReviews: DecisionEntryResponse[]
  recentJournalEntries: JournalEntryResponse[]
  recentWisdomEntries: WisdomEntryResponse[]
  latestMirrorTest: MirrorTestEntryResponse | null
}
