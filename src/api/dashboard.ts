import request from './request'
import type { StandardResponse, DashboardYield, DashboardEmployee } from '@/types'

export const getYieldDashboard = (params?: { year?: number; system?: string; project_type?: string }) => {
  return request.get<StandardResponse<DashboardYield>>('/dashboard/yield', { params })
}

export const getEmployeeDashboard = (params?: { year?: number; month?: number }) => {
  return request.get<StandardResponse<DashboardEmployee>>('/dashboard/employee', { params })
}
