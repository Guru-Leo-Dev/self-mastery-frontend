import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { motion } from 'framer-motion'
import { Flame, CheckCircle2, Circle, Sparkles, BookOpen, Gem, GitBranch, ArrowRight } from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { FullPageSpinner } from '@/components/ui/spinner'
import { ErrorState } from '@/components/shared/ErrorState'
import { EmptyState } from '@/components/shared/EmptyState'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useDashboard } from '../hooks'
import { useAuth } from '@/hooks/useAuth'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
}
const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0 },
}

export default function DashboardPage() {
  const { user } = useAuth()
  const { data, isLoading, isError, refetch } = useDashboard()

  if (isLoading) return <FullPageSpinner />
  if (isError || !data) return <ErrorState onRetry={refetch} />

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user?.firstName ?? ''}`}
        description={format(new Date(), 'EEEE, MMMM d, yyyy')}
      />

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Today's reflection */}
        <motion.div variants={item} className="lg:col-span-1">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Today&apos;s Reflection</CardTitle>
              {data.reflectedToday ? (
                <Badge variant="success">Done</Badge>
              ) : (
                <Badge variant="secondary">Pending</Badge>
              )}
            </CardHeader>
            <CardContent>
              {data.todayReflection ? (
                <div className="space-y-2 text-sm text-text-secondary">
                  <p className="text-text">Mood: {data.todayReflection.moodRating}/10</p>
                  {data.todayReflection.wins && <p className="line-clamp-2">Wins: {data.todayReflection.wins}</p>}
                </div>
              ) : (
                <div className="flex flex-col items-start gap-3">
                  <p className="text-sm text-text-secondary">You haven&apos;t reflected today yet.</p>
                  <Link to="/reflections" className="inline-flex items-center gap-1 text-sm text-gold hover:underline">
                    Reflect now <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Latest mirror test */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold" /> Mirror Test
              </CardTitle>
            </CardHeader>
            <CardContent>
              {data.latestMirrorTest ? (
                <div className="text-sm text-text-secondary">
                  <p className="text-text">
                    Overall:{' '}
                    {(
                      (data.latestMirrorTest.physicalScore! +
                        data.latestMirrorTest.mentalScore! +
                        data.latestMirrorTest.relationshipsScore! +
                        data.latestMirrorTest.careerScore! +
                        data.latestMirrorTest.financialScore! +
                        data.latestMirrorTest.spiritualScore!) /
                      6
                    ).toFixed(1)}
                    /10
                  </p>
                  <p>Last taken {format(new Date(data.latestMirrorTest.testDate!), 'MMM d, yyyy')}</p>
                </div>
              ) : (
                <p className="text-sm text-text-secondary">No assessments yet.</p>
              )}
              <Link to="/mirror-test" className="mt-3 inline-flex items-center gap-1 text-sm text-gold hover:underline">
                View mirror test <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming decision reviews */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-gold" /> Upcoming Reviews
              </CardTitle>
            </CardHeader>
            <CardContent>
              {data.upcomingDecisionReviews.length === 0 ? (
                <p className="text-sm text-text-secondary">No decisions awaiting review.</p>
              ) : (
                <ul className="space-y-2">
                  {data.upcomingDecisionReviews.map((d) => (
                    <li key={d.id} className="text-sm text-text-secondary">
                      <span className="text-text">{d.title}</span>
                      {d.reviewDate && <span> &middot; {format(new Date(d.reviewDate), 'MMM d')}</span>}
                    </li>
                  ))}
                </ul>
              )}
              <Link to="/decisions" className="mt-3 inline-flex items-center gap-1 text-sm text-gold hover:underline">
                View decisions <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>
        </motion.div>

        {/* Habits today */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Habits Today</CardTitle>
            </CardHeader>
            <CardContent>
              {data.activeHabitsToday.length === 0 ? (
                <EmptyState icon={Flame} title="No active habits" description="Start tracking a habit to see it here." />
              ) : (
                <ul className="divide-y divide-border">
                  {data.activeHabitsToday.map((h) => (
                    <li key={h.habit.id} className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        {h.completedToday ? (
                          <CheckCircle2 className="h-5 w-5 text-success" />
                        ) : (
                          <Circle className="h-5 w-5 text-text-secondary" />
                        )}
                        <span className="text-sm text-text">{h.habit.name}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-text-secondary">
                        <Flame className="h-4 w-4 text-gold" />
                        {h.currentStreak}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent journal + wisdom */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-gold" /> Recent Journal
              </CardTitle>
            </CardHeader>
            <CardContent>
              {data.recentJournalEntries.length === 0 ? (
                <p className="text-sm text-text-secondary">No entries yet.</p>
              ) : (
                <ul className="space-y-2">
                  {data.recentJournalEntries.map((e) => (
                    <li key={e.id} className="text-sm text-text">
                      {e.title}
                    </li>
                  ))}
                </ul>
              )}
              <Link to="/journal" className="mt-3 inline-flex items-center gap-1 text-sm text-gold hover:underline">
                Open journal <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {data.recentWisdomEntries.length > 0 && (
        <motion.div variants={item} initial="hidden" animate="show" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gem className="h-4 w-4 text-gold" /> From your Wisdom Vault
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              {data.recentWisdomEntries.map((w) => (
                <blockquote key={w.id} className="rounded-md border border-border bg-surface-hover/40 p-4 text-sm italic text-text-secondary">
                  &ldquo;{w.content}&rdquo;
                  {w.source && <footer className="mt-2 text-xs not-italic text-text-secondary/70">&mdash; {w.source}</footer>}
                </blockquote>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
