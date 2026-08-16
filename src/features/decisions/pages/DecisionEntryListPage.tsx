import { CrudModulePage } from '@/components/shared/CrudModulePage'
import { decisionEntryQueries } from '../DecisionEntry.hooks'
import {
  decisionEntryFields,
  decisionEntryEmptyDefaults,
  decisionEntryToFormValues,
  decisionEntryColumns,
  decisionEntryIcon,
} from '../DecisionEntry.config'
import { decisionEntrySchema } from '../DecisionEntry.schema'

export default function DecisionEntryListPage() {
  return (
    <CrudModulePage
      title='Decision Journal'
      description='Record significant decisions: reasoning, expected vs. actual outcomes.'
      resourceLabel='Decision'
      icon={decisionEntryIcon}
      columns={decisionEntryColumns}
      fields={decisionEntryFields}
      schema={decisionEntrySchema}
      emptyDefaultValues={decisionEntryEmptyDefaults}
      toFormValues={decisionEntryToFormValues}
      hooks={decisionEntryQueries}
    />
  )
}
