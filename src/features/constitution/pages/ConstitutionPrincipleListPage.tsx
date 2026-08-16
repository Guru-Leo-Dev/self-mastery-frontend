import { CrudModulePage } from '@/components/shared/CrudModulePage'
import { constitutionPrincipleQueries } from '../ConstitutionPrinciple.hooks'
import {
  constitutionPrincipleFields,
  constitutionPrincipleEmptyDefaults,
  constitutionPrincipleToFormValues,
  constitutionPrincipleColumns,
  constitutionPrincipleIcon,
} from '../ConstitutionPrinciple.config'
import { constitutionPrincipleSchema } from '../ConstitutionPrinciple.schema'

export default function ConstitutionPrincipleListPage() {
  return (
    <CrudModulePage
      title='Personal Constitution'
      description='A living document of your core values and operating principles.'
      resourceLabel='Principle'
      icon={constitutionPrincipleIcon}
      columns={constitutionPrincipleColumns}
      fields={constitutionPrincipleFields}
      schema={constitutionPrincipleSchema}
      emptyDefaultValues={constitutionPrincipleEmptyDefaults}
      toFormValues={constitutionPrincipleToFormValues}
      hooks={constitutionPrincipleQueries}
    />
  )
}
