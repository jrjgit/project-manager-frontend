export interface StandardResponse<T = any> {
  code: number
  msg: string
  data: T
  path?: string
}

export interface UserInfo {
  uid: string
  username: string
  phone: string
  email: string
  active: number
  deleted: number
  c_time: string
  u_time: string
}

export interface Requirement {
  id: number
  requirement_id: string
  number: string
  title: string
  description?: string
  source: number
  status: number
  person?: string
  relevant?: string
  total?: string
  develop?: string
  test?: string
  priority?: number
  iteration?: string
  project?: string
  scheme?: string
  c_time: string
  u_time: string
}

export interface TaskPool {
  id: number
  task_id: string
  requirement_id: string
  terminal?: string
  description?: string
  develop_total?: string
  status: number
  creator?: string
  owner?: string
  remark?: string
  c_time: string
  u_time: string
}

export interface DevelopTask {
  id: number
  task_id: string
  requirement_id: string
  point_id?: string
  title: string
  description?: string
  status: number
  creator?: string
  owner?: string
  c_time: string
  u_time: string
}

export interface QaTask {
  id: number
  task_id: string
  requirement_id: string
  point_id?: string
  title: string
  description?: string
  status: number
  creator?: string
  owner?: string
  developer?: string
  c_time: string
  u_time: string
}

export interface BugItem {
  id: number
  bug_id: string
  requirement_id: string
  task_id?: string
  title: string
  description?: string
  expected_res?: string
  status: number
  creator?: string
  owner?: string
  developer?: string
  c_time: string
  u_time: string
}

export interface DashboardYield {
  total_received: number
  total_amount: number
  not_started: number
  completed: number
  in_development: number
  in_testing: number
  monthly_received: { month: string; count: number; amount: number }[]
  monthly_completed: { month: string; count: number; amount: number }[]
}

export interface DashboardEmployee {
  in_progress: { name: string; score: number }[]
  delayed: { name: string; score: number }[]
  performance: { name: string; score: number }[]
}
