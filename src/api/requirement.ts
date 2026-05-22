import request from './request'
import type { StandardResponse, Requirement } from '@/types'

export const getRequirementList = (params?: { status?: number; project?: string; person?: string; keyword?: string }) => {
  return request.get<StandardResponse<Requirement[]>>('/requirement/list', { params })
}

export const getRequirementDetail = (id: string) => {
  return request.get<StandardResponse<Requirement>>(`/requirement/${id}`)
}

export const createRequirement = (data: Partial<Requirement>) => {
  return request.post<StandardResponse>('/requirement', data)
}

export const updateRequirement = (id: string, data: Partial<Requirement>) => {
  return request.put<StandardResponse>(`/requirement/${id}`, data)
}

export const claimRequirement = (id: string, person: string) => {
  return request.post<StandardResponse>(`/requirement/${id}/claim`, { person })
}

export const bindRequirement = (id: string, person: string, relevant?: string) => {
  return request.post<StandardResponse>(`/requirement/${id}/bind`, { person, relevant })
}
