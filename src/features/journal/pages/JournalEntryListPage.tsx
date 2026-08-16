import { CrudModulePage } from '@/components/shared/CrudModulePage'
import { journalEntryQueries } from '../JournalEntry.hooks'
import {
  journalEntryFields,
  journalEntryEmptyDefaults,
  journalEntryToFormValues,
  journalEntryColumns,
  journalEntryIcon,
} from '../JournalEntry.config'
import { journalEntrySchema } from '../JournalEntry.schema'

export default function JournalEntryListPage() {
  return (
    <CrudModulePage
      title='Journal'
      description='Free-form personal journaling.'
      resourceLabel='Entry'
      icon={journalEntryIcon}
      columns={journalEntryColumns}
      fields={journalEntryFields}
      schema={journalEntrySchema}
      emptyDefaultValues={journalEntryEmptyDefaults}
      toFormValues={journalEntryToFormValues}
      hooks={journalEntryQueries}
    />
  )
}
