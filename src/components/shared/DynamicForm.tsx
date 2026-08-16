import { Controller, useForm, type FieldValues } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { ZodType } from 'zod'
import { FormField } from '@/components/shared/FormField'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import type { FieldConfig } from '@/types/form'

interface DynamicFormProps<T extends FieldValues> {
  fields: FieldConfig[]
  schema: ZodType<T>
  defaultValues: T
  onSubmit: (values: T) => void
  submitLabel?: string
  loading?: boolean
  onCancel?: () => void
}

export function DynamicForm<T extends FieldValues>({
  fields,
  schema,
  defaultValues,
  onSubmit,
  submitLabel = 'Save',
  loading,
  onCancel,
}: DynamicFormProps<T>) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<T>({
    resolver: zodResolver(schema as never) as never,
    defaultValues: defaultValues as never,
  })

  return (
    <form onSubmit={handleSubmit(onSubmit as never)} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fields.map((field) => {
          const error = (errors as Record<string, { message?: string }>)[field.name]?.message
          const wrapperClass = field.fullWidth ? 'sm:col-span-2' : undefined

          if (field.type === 'textarea') {
            return (
              <FormField key={field.name} label={field.label} htmlFor={field.name} error={error} required={field.required} hint={field.hint} className={wrapperClass ?? 'sm:col-span-2'}>
                <Textarea id={field.name} placeholder={field.placeholder} invalid={!!error} {...register(field.name as never)} />
              </FormField>
            )
          }

          if (field.type === 'select') {
            return (
              <FormField key={field.name} label={field.label} htmlFor={field.name} error={error} required={field.required} className={wrapperClass}>
                <Controller
                  name={field.name as never}
                  control={control}
                  render={({ field: ctrl }) => (
                    <Select value={ctrl.value as string} onValueChange={ctrl.onChange}>
                      <SelectTrigger id={field.name}>
                        <SelectValue placeholder={field.placeholder ?? 'Select…'} />
                      </SelectTrigger>
                      <SelectContent>
                        {field.options?.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </FormField>
            )
          }

          if (field.type === 'checkbox') {
            return (
              <div key={field.name} className={wrapperClass ?? 'flex items-center gap-2 pt-6'}>
                <Controller
                  name={field.name as never}
                  control={control}
                  render={({ field: ctrl }) => (
                    <Checkbox id={field.name} checked={ctrl.value as boolean} onCheckedChange={ctrl.onChange} />
                  )}
                />
                <label htmlFor={field.name} className="text-sm text-text">
                  {field.label}
                </label>
              </div>
            )
          }

          if (field.type === 'number') {
            return (
              <FormField key={field.name} label={field.label} htmlFor={field.name} error={error} required={field.required} hint={field.hint} className={wrapperClass}>
                <Input
                  id={field.name}
                  type="number"
                  min={field.min}
                  max={field.max}
                  placeholder={field.placeholder}
                  invalid={!!error}
                  {...register(field.name as never, { valueAsNumber: true })}
                />
              </FormField>
            )
          }

          if (field.type === 'date') {
            return (
              <FormField key={field.name} label={field.label} htmlFor={field.name} error={error} required={field.required} className={wrapperClass}>
                <Input id={field.name} type="date" invalid={!!error} {...register(field.name as never)} />
              </FormField>
            )
          }

          return (
            <FormField key={field.name} label={field.label} htmlFor={field.name} error={error} required={field.required} hint={field.hint} className={wrapperClass}>
              <Input id={field.name} type="text" placeholder={field.placeholder} invalid={!!error} {...register(field.name as never)} />
            </FormField>
          )
        })}
      </div>

      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
        )}
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
