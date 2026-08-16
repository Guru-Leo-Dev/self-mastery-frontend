import { CrudModulePage } from '@/components/shared/CrudModulePage'
import { wisdomEntryQueries } from '../WisdomEntry.hooks'
import {
  wisdomEntryFields,
  wisdomEntryEmptyDefaults,
  wisdomEntryToFormValues,
  wisdomEntryColumns,
  wisdomEntryIcon,
} from '../WisdomEntry.config'
import { wisdomEntrySchema } from '../WisdomEntry.schema'

export default function WisdomEntryListPage() {
  return (
    <CrudModulePage
      title='Wisdom Vault'
      description='A curated vault of quotes, lessons, and personal insights.'
      resourceLabel='Entry'
      icon={wisdomEntryIcon}
      columns={wisdomEntryColumns}
      fields={wisdomEntryFields}
      schema={wisdomEntrySchema}
      emptyDefaultValues={wisdomEntryEmptyDefaults}
      toFormValues={wisdomEntryToFormValues}
      hooks={wisdomEntryQueries}
    />
  )
}
