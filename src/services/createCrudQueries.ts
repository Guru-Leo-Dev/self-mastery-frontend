import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseQueryOptions,
} from '@tanstack/react-query'
import type { PageParams } from './createCrudApi'
import type { PageResponse } from '@/types/api'

interface CrudApi<TResponse, TRequest> {
  list: (params?: PageParams) => Promise<PageResponse<TResponse>>
  getById: (id: string) => Promise<TResponse>
  create: (payload: TRequest) => Promise<TResponse>
  update: (id: string, payload: TRequest) => Promise<TResponse>
  remove: (id: string) => Promise<void>
}

/**
 * Wraps a createCrudApi() client with React Query hooks (list/detail queries,
 * create/update/delete mutations that invalidate the resource's cache on success).
 */
export function createCrudQueries<TResponse, TRequest>(
  queryKey: string,
  api: CrudApi<TResponse, TRequest>
) {
  function useList(params?: PageParams, options?: Partial<UseQueryOptions<PageResponse<TResponse>>>) {
    return useQuery({
      queryKey: [queryKey, 'list', params],
      queryFn: () => api.list(params),
      ...options,
    })
  }

  function useDetail(id: string | undefined) {
    return useQuery({
      queryKey: [queryKey, 'detail', id],
      queryFn: () => api.getById(id as string),
      enabled: Boolean(id),
    })
  }

  function useCreate() {
    const queryClient = useQueryClient()
    return useMutation({
      mutationFn: (payload: TRequest) => api.create(payload),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [queryKey, 'list'] })
      },
    })
  }

  function useUpdate() {
    const queryClient = useQueryClient()
    return useMutation({
      mutationFn: ({ id, payload }: { id: string; payload: TRequest }) => api.update(id, payload),
      onSuccess: (_data, variables) => {
        queryClient.invalidateQueries({ queryKey: [queryKey, 'list'] })
        queryClient.invalidateQueries({ queryKey: [queryKey, 'detail', variables.id] })
      },
    })
  }

  function useDelete() {
    const queryClient = useQueryClient()
    return useMutation({
      mutationFn: (id: string) => api.remove(id),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [queryKey, 'list'] })
      },
    })
  }

  return { useList, useDetail, useCreate, useUpdate, useDelete }
}
