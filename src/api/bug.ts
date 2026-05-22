import request from './request'
import type { StandardResponse, BugItem } from '@/types'

export const getBugList = (params?: { requirement_id?: string; task_id?: string; status?: number }) => {
  return request.get<StandardResponse<BugItem[]>>('/bug/list', { params })
}

export const getBugDetail = (id: string) => {
  return request.get<StandardResponse<BugItem>>(`/bug/${id}`)
}

export const createBug = (data: Partial<BugItem>) => {
  return request.post<StandardResponse>('/bug', data)
}

export const updateBug = (id: string, data: Partial<BugItem>) => {
  return request.put<StandardResponse>(`/bug/${id}`, data)
}

export const deleteBug = (id: string) => {
  return request.delete<StandardResponse>(`/bug/${id}`)
}

export const transferBug = (id: string, owner?: string, developer?: string) => {
  return request.post<StandardResponse>(`/bug/${id}/transfer`, { owner, developer })
}
