import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios'
import type { StandardResponse } from '@/types'

const request: AxiosInstance = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('pm_token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    // 后端登录/注册需要此 header
    if (config.headers) {
      config.headers['sec-ch-ua-platform'] = 'Windows'
    }
    // 过滤掉查询参数中的 null/undefined/空字符串，避免 FastAPI 422
    if (config.params) {
      config.params = Object.fromEntries(
        Object.entries(config.params).filter(([, v]) => v !== null && v !== undefined && v !== '')
      )
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

request.interceptors.response.use(
  (response: AxiosResponse<StandardResponse>) => {
    const res = response.data
    if (res.code !== 1001) {
      ;(window as any).$message?.error(res.msg || '请求失败')
      return Promise.reject(new Error(res.msg || '请求失败'))
    }
    return response
  },
  (error) => {
    // 优先取后端返回的业务错误信息
    const backendMsg = error.response?.data?.msg
    const displayMsg = backendMsg || error.message || '网络异常'
    ;(window as any).$message?.error(displayMsg)
    return Promise.reject(new Error(displayMsg))
  }
)

export default request
