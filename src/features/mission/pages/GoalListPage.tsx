import { CrudModulePage } from '@/components/shared/CrudModulePage'
import { goalQueries } from '../Goal.hooks'
import {
  goalFields,
  goalEmptyDefaults,
  goalToFormValues,
  goalColumns,
  goalIcon,
} from '../Goal.config'
import { goalSchema } from '../Goal.schema'

export default function GoalListPage() {
  return (
    <CrudModulePage
      title='Goals'
      description='Concrete goals that ladder up to your mission.'
      resourceLabel='Goal'
      icon={goalIcon}
      columns={goalColumns}
      fields={goalFields}
      schema={goalSchema}
      emptyDefaultValues={goalEmptyDefaults}
      toFormValues={goalToFormValues}
      hooks={goalQueries}
    />
  )
}
