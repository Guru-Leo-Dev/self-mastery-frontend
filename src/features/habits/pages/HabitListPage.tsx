import { useNavigate } from 'react-router-dom'
import { ListChecks } from 'lucide-react'
import { CrudModulePage } from '@/components/shared/CrudModulePage'
import { Button } from '@/components/ui/button'
import { habitQueries } from '../Habit.hooks'
import {
  habitFields,
  habitEmptyDefaults,
  habitToFormValues,
  habitColumns,
  habitIcon,
} from '../Habit.config'
import { habitSchema } from '../Habit.schema'

export default function HabitListPage() {
  const navigate = useNavigate()

  return (
    <CrudModulePage
      title="Habits"
      description="Recurring habits you're building or breaking."
      resourceLabel="Habit"
      icon={habitIcon}
      columns={habitColumns}
      fields={habitFields}
      schema={habitSchema}
      emptyDefaultValues={habitEmptyDefaults}
      toFormValues={habitToFormValues}
      hooks={habitQueries}
      rowAction={(item) => (
        <Button variant="ghost" size="icon" onClick={() => navigate(`/habits/${item.id}`)} title="View logs">
          <ListChecks className="h-4 w-4" />
        </Button>
      )}
    />
  )
}
