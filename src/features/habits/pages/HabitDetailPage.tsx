import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ListChecks } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { FullPageSpinner } from '@/components/ui/spinner'
import { ErrorState } from '@/components/shared/ErrorState'
import { CrudModulePage } from '@/components/shared/CrudModulePage'
import { habitQueries } from '../Habit.hooks'
import { createHabitLogQueries } from '../HabitLog.hooks'
import { HabitHeatmap } from '../HabitHeatmap'
import {
  habitLogFields,
  habitLogEmptyDefaults,
  habitLogToFormValues,
  habitLogColumns,
} from '../HabitLog.config'
import { habitLogSchema } from '../HabitLog.schema'

const frequencyLabels: Record<string, string> = { DAILY: 'Daily', WEEKLY: 'Weekly', MONTHLY: 'Monthly' }

export default function HabitDetailPage() {
  const { habitId } = useParams<{ habitId: string }>()
  const navigate = useNavigate()

  const { data: habit, isLoading, isError, refetch } = habitQueries.useDetail(habitId)
  const logQueries = createHabitLogQueries(habitId ?? '')

  // A separate, larger fetch just for the heatmap - independent from the
  // paginated table below, which manages its own page/size for editing.
  const { data: yearOfLogs } = logQueries.useList({ page: 0, size: 400 })

  if (isLoading) return <FullPageSpinner />
  if (isError || !habit) return <ErrorState onRetry={refetch} message="We couldn't load this habit." />

  return (
    <div>
      <Button variant="ghost" size="sm" onClick={() => navigate('/habits')} className="mb-4">
        <ArrowLeft className="h-4 w-4" /> Back to Habits
      </Button>

      <Card className="mb-6">
        <CardContent className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-xl font-semibold text-text">{habit.name}</h2>
            {habit.description && <p className="mt-1 text-sm text-text-secondary">{habit.description}</p>}
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>{frequencyLabels[habit.frequency as string] ?? habit.frequency}</Badge>
            <Badge variant="secondary">Target: {habit.targetCount}</Badge>
            {habit.active ? <Badge variant="success">Active</Badge> : <Badge variant="secondary">Inactive</Badge>}
          </div>
        </CardContent>
      </Card>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Consistency</CardTitle>
          <CardDescription>The last year, one square per day. Darker means a longer streak.</CardDescription>
        </CardHeader>
        <CardContent>
          <HabitHeatmap logs={yearOfLogs?.content ?? []} />
        </CardContent>
      </Card>

      <CrudModulePage
        title="Completion Logs"
        description="Track each day you complete this habit."
        resourceLabel="Log"
        icon={ListChecks}
        columns={habitLogColumns}
        fields={habitLogFields}
        schema={habitLogSchema}
        emptyDefaultValues={habitLogEmptyDefaults}
        toFormValues={habitLogToFormValues}
        hooks={logQueries}
      />
    </div>
  )
}
