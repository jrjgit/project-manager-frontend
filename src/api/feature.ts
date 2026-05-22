import request from './request'
import type { StandardResponse, TaskPool } from '@/types'

export const getFeatureList = (params?: { requirement_id?: string; status?: number }) => {
  return request.get<StandardResponse<TaskPool[]>>('/task-pool/list', { params })
}

export const getFeatureDetail = (id: string) => {
  return request.get<StandardResponse<TaskPool>>(`/task-pool/${id}`)
}

export const createFeature = (data: Partial<TaskPool>) => {
  return request.post<StandardResponse>('/task-pool', data)
}

export const updateFeature = (id: string, data: Partial<TaskPool>) => {
  return request.put<StandardResponse>(`/task-pool/${id}`, data)
}

export const deleteFeature = (id: string) => {
  return request.delete<StandardResponse>(`/task-pool/${id}`)
}

export const lockFeature = (id: string) => {
  return request.post<StandardResponse>(`/task-pool/${id}/lock`)
}
