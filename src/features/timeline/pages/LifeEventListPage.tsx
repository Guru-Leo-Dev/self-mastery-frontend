import { CrudModulePage } from '@/components/shared/CrudModulePage'
import { lifeEventQueries } from '../LifeEvent.hooks'
import {
  lifeEventFields,
  lifeEventEmptyDefaults,
  lifeEventToFormValues,
  lifeEventColumns,
  lifeEventIcon,
} from '../LifeEvent.config'
import { lifeEventSchema } from '../LifeEvent.schema'

export default function LifeEventListPage() {
  return (
    <CrudModulePage
      title='Life Timeline'
      description='Significant life events plotted along your personal timeline.'
      resourceLabel='Event'
      icon={lifeEventIcon}
      columns={lifeEventColumns}
      fields={lifeEventFields}
      schema={lifeEventSchema}
      emptyDefaultValues={lifeEventEmptyDefaults}
      toFormValues={lifeEventToFormValues}
      hooks={lifeEventQueries}
    />
  )
}
