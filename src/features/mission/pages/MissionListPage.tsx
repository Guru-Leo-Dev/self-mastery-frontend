import { CrudModulePage } from '@/components/shared/CrudModulePage'
import { missionQueries } from '../Mission.hooks'
import {
  missionFields,
  missionEmptyDefaults,
  missionToFormValues,
  missionColumns,
  missionIcon,
} from '../Mission.config'
import { missionSchema } from '../Mission.schema'

export default function MissionListPage() {
  return (
    <CrudModulePage
      title='Mission'
      description='Your overarching life mission and vision statement.'
      resourceLabel='Mission'
      icon={missionIcon}
      columns={missionColumns}
      fields={missionFields}
      schema={missionSchema}
      emptyDefaultValues={missionEmptyDefaults}
      toFormValues={missionToFormValues}
      hooks={missionQueries}
    />
  )
}
