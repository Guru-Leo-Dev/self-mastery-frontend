import { CrudModulePage } from '@/components/shared/CrudModulePage'
import { mirrorTestEntryQueries } from '../MirrorTestEntry.hooks'
import {
  mirrorTestEntryFields,
  mirrorTestEntryEmptyDefaults,
  mirrorTestEntryToFormValues,
  mirrorTestEntryColumns,
  mirrorTestEntryIcon,
} from '../MirrorTestEntry.config'
import { mirrorTestEntrySchema } from '../MirrorTestEntry.schema'

export default function MirrorTestEntryListPage() {
  return (
    <CrudModulePage
      title='Mirror Test'
      description='Periodic self-assessment across the key domains of your life.'
      resourceLabel='Assessment'
      icon={mirrorTestEntryIcon}
      columns={mirrorTestEntryColumns}
      fields={mirrorTestEntryFields}
      schema={mirrorTestEntrySchema}
      emptyDefaultValues={mirrorTestEntryEmptyDefaults}
      toFormValues={mirrorTestEntryToFormValues}
      hooks={mirrorTestEntryQueries}
    />
  )
}
