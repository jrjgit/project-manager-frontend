import request from './request'
import type { StandardResponse, UserInfo } from '@/types'

export const userLogin = (data: { phone: string; password: string }) => {
  return request.post<StandardResponse<{ token: string }>>('/user/login', data)
}

export const userRegister = (data: { phone: string; email: string; password: string; password_confirm: string }) => {
  return request.post<StandardResponse>('/user/register', data)
}

export const getUserList = () => {
  return request.get<StandardResponse<UserInfo[]>>('/user/list')
}

export const getRelevantUsers = (requirementId: string) => {
  return request.get<StandardResponse<UserInfo[]>>(`/user/relevant/${requirementId}`)
}
