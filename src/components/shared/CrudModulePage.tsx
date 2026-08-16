import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import type { FieldValues } from 'react-hook-form'
import type { ZodType } from 'zod'
import { toast } from 'sonner'

import { PageHeader } from '@/components/shared/PageHeader'
import { EmptyState } from '@/components/shared/EmptyState'
import { ErrorState } from '@/components/shared/ErrorState'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { Pagination } from '@/components/shared/Pagination'
import { DynamicForm } from '@/components/shared/DynamicForm'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { FieldConfig } from '@/types/form'
import type { ColumnConfig } from '@/types/table'
import { ApiError } from '@/types/api'

interface WithId {
  id: string
}

interface CrudHooks<TResponse, TRequest> {
  useList: (params?: { page?: number; size?: number }) => {
    data?: { content: TResponse[]; page: number; totalPages: number }
    isLoading: boolean
    isError: boolean
    refetch: () => void
  }
  useCreate: () => {
    mutate: (payload: TRequest, opts?: { onSuccess?: () => void; onError?: (e: unknown) => void }) => void
    isPending: boolean
  }
  useUpdate: () => {
    mutate: (
      vars: { id: string; payload: TRequest },
      opts?: { onSuccess?: () => void; onError?: (e: unknown) => void }
    ) => void
    isPending: boolean
  }
  useDelete: () => {
    mutate: (id: string, opts?: { onSuccess?: () => void; onError?: (e: unknown) => void }) => void
    isPending: boolean
  }
}

interface CrudModulePageProps<TResponse extends WithId, TRequest extends FieldValues> {
  title: string
  description?: string
  resourceLabel: string
  icon: LucideIcon
  columns: ColumnConfig<TResponse>[]
  fields: FieldConfig[]
  schema: ZodType<TRequest>
  emptyDefaultValues: TRequest
  toFormValues: (item: TResponse) => TRequest
  hooks: CrudHooks<TResponse, TRequest>
  pageSize?: number
  headerAction?: React.ReactNode
  rowAction?: (item: TResponse) => React.ReactNode
}

export function CrudModulePage<TResponse extends WithId, TRequest extends FieldValues>({
  title,
  description,
  resourceLabel,
  icon,
  columns,
  fields,
  schema,
  emptyDefaultValues,
  toFormValues,
  hooks,
  pageSize = 10,
  headerAction,
  rowAction,
}: CrudModulePageProps<TResponse, TRequest>) {
  const [page, setPage] = useState(0)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<TResponse | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<TResponse | null>(null)

  const { data, isLoading, isError, refetch } = hooks.useList({ page, size: pageSize })
  const createMutation = hooks.useCreate()
  const updateMutation = hooks.useUpdate()
  const deleteMutation = hooks.useDelete()

  const openCreate = () => {
    setEditing(null)
    setDialogOpen(true)
  }

  const openEdit = (item: TResponse) => {
    setEditing(item)
    setDialogOpen(true)
  }

  const handleSubmit = (values: TRequest) => {
    if (editing) {
      updateMutation.mutate(
        { id: editing.id, payload: values },
        {
          onSuccess: () => {
            toast.success(`${resourceLabel} updated`)
            setDialogOpen(false)
          },
          onError: (e) => toast.error(e instanceof ApiError ? e.message : 'Update failed'),
        }
      )
    } else {
      createMutation.mutate(values, {
        onSuccess: () => {
          toast.success(`${resourceLabel} created`)
          setDialogOpen(false)
        },
        onError: (e) => toast.error(e instanceof ApiError ? e.message : 'Create failed'),
      })
    }
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    deleteMutation.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success(`${resourceLabel} deleted`)
        setDeleteTarget(null)
      },
      onError: (e) => {
        toast.error(e instanceof ApiError ? e.message : 'Delete failed')
        setDeleteTarget(null)
      },
    })
  }

  return (
    <div>
      <PageHeader
        title={title}
        description={description}
        action={
          <div className="flex items-center gap-2">
            {headerAction}
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" /> New {resourceLabel}
            </Button>
          </div>
        }
      />

      {isLoading && (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      )}

      {isError && <ErrorState onRetry={refetch} />}

      {!isLoading && !isError && data && data.content.length === 0 && (
        <EmptyState
          icon={icon}
          title={`No ${resourceLabel.toLowerCase()}s yet`}
          description={`Create your first ${resourceLabel.toLowerCase()} to get started.`}
          actionLabel={`New ${resourceLabel}`}
          onAction={openCreate}
        />
      )}

      {!isLoading && !isError && data && data.content.length > 0 && (
        <>
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((col) => (
                  <TableHead key={col.key} className={col.className}>
                    {col.header}
                  </TableHead>
                ))}
                <TableHead className="w-24 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.content.map((item) => (
                <TableRow key={item.id}>
                  {columns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      {col.render(item)}
                    </TableCell>
                  ))}
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      {rowAction?.(item)}
                      <Button variant="ghost" size="icon" onClick={() => openEdit(item)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(item)}>
                        <Trash2 className="h-4 w-4 text-danger" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <Pagination page={data.page} totalPages={data.totalPages} onPageChange={setPage} />
        </>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editing ? `Edit ${resourceLabel}` : `New ${resourceLabel}`}
            </DialogTitle>
            <DialogDescription>
              {editing ? `Update the details below.` : `Fill in the details below.`}
            </DialogDescription>
          </DialogHeader>
          <DynamicForm
            fields={fields}
            schema={schema}
            defaultValues={editing ? toFormValues(editing) : emptyDefaultValues}
            onSubmit={handleSubmit}
            loading={createMutation.isPending || updateMutation.isPending}
            onCancel={() => setDialogOpen(false)}
            submitLabel={editing ? 'Save changes' : 'Create'}
          />
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={`Delete ${resourceLabel}?`}
        description="This action cannot be undone."
        onConfirm={handleDelete}
        loading={deleteMutation.isPending}
      />
    </div>
  )
}
