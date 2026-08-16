import { CrudModulePage } from '@/components/shared/CrudModulePage'
import { dailyReflectionQueries } from '../DailyReflection.hooks'
import {
  dailyReflectionFields,
  dailyReflectionEmptyDefaults,
  dailyReflectionToFormValues,
  dailyReflectionColumns,
  dailyReflectionIcon,
} from '../DailyReflection.config'
import { dailyReflectionSchema } from '../DailyReflection.schema'

export default function DailyReflectionListPage() {
  return (
    <CrudModulePage
      title='Daily Reflection'
      description='End-of-day structured reflection: gratitude, wins, challenges, and mood.'
      resourceLabel='Reflection'
      icon={dailyReflectionIcon}
      columns={dailyReflectionColumns}
      fields={dailyReflectionFields}
      schema={dailyReflectionSchema}
      emptyDefaultValues={dailyReflectionEmptyDefaults}
      toFormValues={dailyReflectionToFormValues}
      hooks={dailyReflectionQueries}
    />
  )
}
