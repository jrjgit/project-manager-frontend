import request from './request'
import type { StandardResponse, DevelopTask } from '@/types'

export const getDevTaskList = (params?: { requirement_id?: string; status?: number }) => {
  return request.get<StandardResponse<DevelopTask[]>>('/dev-task/list', { params })
}

export const getDevTaskDetail = (id: string) => {
  return request.get<StandardResponse<DevelopTask>>(`/dev-task/${id}`)
}

export const createDevTask = (data: Partial<DevelopTask>) => {
  return request.post<StandardResponse>('/dev-task', data)
}

export const updateDevTask = (id: string, data: Partial<DevelopTask>) => {
  return request.put<StandardResponse>(`/dev-task/${id}`, data)
}

export const deleteDevTask = (id: string) => {
  return request.delete<StandardResponse>(`/dev-task/${id}`)
}

export const transferDevTask = (id: string, owner: string) => {
  return request.post<StandardResponse>(`/dev-task/${id}/transfer`, { owner })
}
