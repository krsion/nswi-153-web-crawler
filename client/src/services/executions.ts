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

const PAGE_SIZE = 10

export async function getExecutions(
  page: number,
  pageSize: number = PAGE_SIZE,
  recordId?: number
): Promise<Execution[]> {
  const params = recordId
    ? new URLSearchParams({
        pageNumber: page.toString(),
        pageSize: pageSize.toString(),
        websiteRecordId: recordId.toString(),
      })
    : new URLSearchParams({
        pageNumber: page.toString(),
        pageSize: pageSize.toString(),
      })
  const response = await fetch('./api/Executions?' + params)
  if (!response.ok) return []
  const data = await response.json()
  //console.log(data)
  return data.data
}
