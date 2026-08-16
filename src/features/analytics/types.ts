export interface DecisionAnalytics {
  totalDecisions: number
  reviewedDecisions: number
  pendingReviews: number
  averageConfidenceLevel: number | null
  averageOutcomeRating: number | null
  averageAccuracyDelta: number | null
}

export interface HabitAnalytics {
  habitId: string
  habitName: string
  completedLast30Days: number
  completionRatePercent: number
  currentStreak: number
}

export interface MoodTrendPoint {
  date: string
  moodRating: number
}

export interface AnalyticsSummary {
  totalHabits: number
  activeHabits: number
  totalJournalEntries: number
  totalReflections: number
  totalWisdomEntries: number
  totalLifeEvents: number
  averageMoodLast30Days: number | null
  decisions: DecisionAnalytics
  habitBreakdown: HabitAnalytics[]
}
