import request from './request'
import type { StandardResponse, QaTask } from '@/types'

export const getQaTaskList = (params?: { requirement_id?: string; status?: number }) => {
  return request.get<StandardResponse<QaTask[]>>('/qa-task/list', { params })
}

export const getQaTaskDetail = (id: string) => {
  return request.get<StandardResponse<QaTask>>(`/qa-task/${id}`)
}

export const createQaTask = (data: Partial<QaTask>) => {
  return request.post<StandardResponse>('/qa-task', data)
}

export const updateQaTask = (id: string, data: Partial<QaTask>) => {
  return request.put<StandardResponse>(`/qa-task/${id}`, data)
}

export const deleteQaTask = (id: string) => {
  return request.delete<StandardResponse>(`/qa-task/${id}`)
}

export const transferQaTask = (id: string, owner: string) => {
  return request.post<StandardResponse>(`/qa-task/${id}/transfer`, { owner })
}
