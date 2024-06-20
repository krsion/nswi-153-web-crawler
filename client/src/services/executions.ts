import { ExecutionStatus } from './website-records'

export interface Execution {
  id: number
  websiteId: number
  websiteRecordLabel: string
  status: ExecutionStatus
  sitesCrawled: number
  startTime: string
  endTime: string
}

export function getExecutions() {}
