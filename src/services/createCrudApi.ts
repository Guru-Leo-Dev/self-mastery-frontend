import apiClient from './apiClient'
import type { ApiResponse, PageResponse } from '@/types/api'

export interface PageParams {
  page?: number
  size?: number
}

/**
 * Builds a typed CRUD client for a REST resource that follows the backend's
 * consistent shape: POST /, GET /?page=&size=, GET /:id, PUT /:id, DELETE /:id,
 * every response wrapped in { success, message, data, timestamp }.
 */
export function createCrudApi<TResponse, TRequest>(basePath: string) {
  return {
    list: async (params?: PageParams): Promise<PageResponse<TResponse>> => {
      const res = await apiClient.get<ApiResponse<PageResponse<TResponse>>>(basePath, { params })
      return res.data.data
    },

    getById: async (id: string): Promise<TResponse> => {
      const res = await apiClient.get<ApiResponse<TResponse>>(`${basePath}/${id}`)
      return res.data.data
    },

    create: async (payload: TRequest): Promise<TResponse> => {
      const res = await apiClient.post<ApiResponse<TResponse>>(basePath, payload)
      return res.data.data
    },

    update: async (id: string, payload: TRequest): Promise<TResponse> => {
      const res = await apiClient.put<ApiResponse<TResponse>>(`${basePath}/${id}`, payload)
      return res.data.data
    },

    remove: async (id: string): Promise<void> => {
      await apiClient.delete(`${basePath}/${id}`)
    },
  }
}
