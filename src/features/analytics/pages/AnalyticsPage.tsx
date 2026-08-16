import { useState } from 'react'
import { format } from 'date-fns'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts'
import { TrendingUp, Flame, Repeat, BookOpen, Sunrise, Gem, History, GitBranch } from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { FullPageSpinner } from '@/components/ui/spinner'
import { ErrorState } from '@/components/shared/ErrorState'
import { EmptyState } from '@/components/shared/EmptyState'
import { useAnalyticsSummary, useMoodTrend } from '../hooks'

const GOLD = 'var(--color-gold)'
const GOLD_SOFT = 'var(--color-gold-soft)'

function StatCard({ label, value, icon: Icon }: { label: string; value: string | number; icon: typeof TrendingUp }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-muted">
          <Icon className="h-5 w-5 text-gold" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-text-secondary">{label}</p>
          <p className="font-heading text-xl font-semibold text-text">{value}</p>
        </div>
      </CardContent>
    </Card>
  )
}

export default function AnalyticsPage() {
  const [days] = useState(30)
  const { data: summary, isLoading, isError, refetch } = useAnalyticsSummary()
  const { data: moodTrend, isLoading: moodLoading } = useMoodTrend(days)

  if (isLoading) return <FullPageSpinner />
  if (isError || !summary) return <ErrorState onRetry={refetch} />

  const chartData = (moodTrend ?? []).map((p) => ({
    date: format(new Date(p.date), 'MMM d'),
    mood: p.moodRating,
  }))

  const habitChartData = summary.habitBreakdown.map((h) => ({
    name: h.habitName.length > 14 ? h.habitName.slice(0, 14) + '…' : h.habitName,
    completion: Math.round(h.completionRatePercent),
    streak: h.currentStreak,
  }))

  return (
    <div>
      <PageHeader title="Analytics" description="Patterns and progress derived from your activity." />

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard label="Active Habits" value={summary.activeHabits} icon={Repeat} />
        <StatCard label="Journal Entries" value={summary.totalJournalEntries} icon={BookOpen} />
        <StatCard label="Reflections" value={summary.totalReflections} icon={Sunrise} />
        <StatCard label="Wisdom Saved" value={summary.totalWisdomEntries} icon={Gem} />
        <StatCard label="Life Events" value={summary.totalLifeEvents} icon={History} />
        <StatCard
          label="Avg. Mood (30d)"
          value={summary.averageMoodLast30Days ? summary.averageMoodLast30Days.toFixed(1) : '—'}
          icon={TrendingUp}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Mood Trend ({days} days)</CardTitle>
          </CardHeader>
          <CardContent>
            {moodLoading ? (
              <div className="flex h-64 items-center justify-center text-sm text-text-secondary">Loading…</div>
            ) : chartData.length === 0 ? (
              <EmptyState icon={Sunrise} title="No reflections yet" description="Log a daily reflection to see your mood trend." />
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="date" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis domain={[0, 10]} stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 8, fontSize: 12 }}
                    labelStyle={{ color: 'var(--color-text)' }}
                  />
                  <Line type="monotone" dataKey="mood" stroke={GOLD} strokeWidth={2} dot={{ fill: GOLD_SOFT, r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Habit Completion Rate</CardTitle>
            <CardDescription>% of eligible days completed, over the last 30 days (or since creation if newer)</CardDescription>
          </CardHeader>
          <CardContent>
            {habitChartData.length === 0 ? (
              <EmptyState icon={Flame} title="No habits yet" description="Create a habit to see completion analytics." />
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={habitChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="name" stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis domain={[0, 100]} stroke="var(--color-text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                  <Tooltip
                    contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 8, fontSize: 12 }}
                    labelStyle={{ color: 'var(--color-text)' }}
                    formatter={(value) => [`${value}%`, 'Completion rate']}
                  />
                  <Bar dataKey="completion" name="Completion rate" fill={GOLD} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-gold" /> Decision-Making Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="text-xs text-text-secondary">Total Decisions</p>
              <p className="font-heading text-lg text-text">{summary.decisions.totalDecisions}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Reviewed</p>
              <p className="font-heading text-lg text-text">{summary.decisions.reviewedDecisions}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Avg. Confidence</p>
              <p className="font-heading text-lg text-text">
                {summary.decisions.averageConfidenceLevel?.toFixed(1) ?? '—'}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-secondary">Avg. Outcome</p>
              <p className="font-heading text-lg text-text">
                {summary.decisions.averageOutcomeRating?.toFixed(1) ?? '—'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
