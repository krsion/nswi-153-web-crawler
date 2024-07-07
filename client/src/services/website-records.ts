type Tag = string

export enum ExecutionStatus {
  InProgress = 'InProgress',
  Success = 'Success',
  ServerError = 'ServerError',
}

interface Execution {
  status: ExecutionStatus
  endTime: string
}

export interface WebsiteRecord {
  id: number
  url: string
  boundaryRegExp: string
  periodicityDay: number
  periodicityHour: number
  periodicityMinute: number
  label: string
  isActive: boolean
  tags?: Tag[]
  executions?: Execution[]
  lastExecutionStartDate?: string
  lastExecutionStatus?: string
}

export enum SortType {
  Id = 'Id',
  Url = 'Url',
  Execution = 'LastExecutionStartDate',
}

export enum FilterType {
  Url = 'Url',
  Label = 'Label',
  Tag = 'Tag',
}

export function periodicityToString(day: number, hour: number, minute: number) {
  if (day < 0 || hour < 0 || minute < 0) return undefined
  function addLeadingZero(x: number) {
    if (x < 10) return '0' + x.toString()
    else return x.toString()
  }
  return (
    day.toString() + ':' + addLeadingZero(hour) + ':' + addLeadingZero(minute)
  )
}

export const PAGE_SIZE = 10
const MAX_INT_32 = Math.pow(2, 31) - 1

export async function getAllRecords(
  page: number = 1,
  sortAsc: boolean = true,
  sortBy: SortType = SortType.Id,
  filter?: string,
  filterBy?: FilterType,
  pageSize: number = MAX_INT_32
): Promise<WebsiteRecord[]> {
  const params =
    filter && filterBy
      ? new URLSearchParams({
          pageNumber: page.toString(),
          pageSize: pageSize.toString(),
          sortingAscending: sortAsc.toString(),
          sortingByField: sortBy,
          filterValue: filter,
          filterByField: filterBy,
        })
      : new URLSearchParams({
          pageNumber: page.toString(),
          pageSize: pageSize.toString(),
          sortingAscending: sortAsc.toString(),
          sortingByField: sortBy,
        })
  const response = await fetch('./api/WebsiteRecords?' + params)
  if (!response.ok) return []
  const data = await response.json()
  return data
}

export async function addRecord(
  url: string,
  regExp: string,
  periodicity: number,
  label: string,
  active: boolean,
  tags: string[] | undefined
): Promise<null | WebsiteRecord> {
  const days = Math.floor(periodicity / (24 * 60))
  periodicity %= 24 * 60
  const hours = Math.floor(periodicity / 60)
  periodicity %= 60
  const minutes = periodicity
  const record: WebsiteRecord = {
    id: 0,
    url: url,
    boundaryRegExp: regExp,
    label: label,
    isActive: active,
    periodicityMinute: minutes,
    periodicityHour: hours,
    periodicityDay: days,
    tags: [...new Set(tags)],
    lastExecutionStartDate: undefined,
    lastExecutionStatus: undefined,
  }

  const response = await fetch('./api/WebsiteRecords', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(record),
  })
  if (response.ok) {
    const id: number = (await response.json()).id
    record.id = id
    return record
  }
  return null
}

export async function updateRecord(
  id: number,
  url: string,
  regExp: string,
  periodicity: number,
  label: string,
  active: boolean,
  tags: string[] | undefined,
  oldRecord: WebsiteRecord
): Promise<null | WebsiteRecord> {
  const days = Math.floor(periodicity / (24 * 60))
  periodicity %= 24 * 60
  const hours = Math.floor(periodicity / 60)
  periodicity %= 60
  const minutes = periodicity
  const record: WebsiteRecord = {
    id: id,
    url: url,
    boundaryRegExp: regExp,
    label: label,
    isActive: active,
    periodicityMinute: minutes,
    periodicityHour: hours,
    periodicityDay: days,
    tags: [...new Set(tags)],
  }

  const response = await fetch(`./api/WebsiteRecords/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(record),
  })
  if (response.ok)
    return {
      ...record,
      executions: oldRecord.executions,
      lastExecutionStartDate: oldRecord.lastExecutionStartDate,
      lastExecutionStatus: oldRecord.lastExecutionStatus,
    }
  return null
}

export async function deleteRecord(id: number): Promise<boolean> {
  const response = await fetch(`./api/WebsiteRecords/${id}`, {
    method: 'DELETE',
  })
  return response.ok
}

export async function executeRecord(id: number): Promise<boolean> {
  const response = await fetch(`./api/WebsiteRecords/${id}/Execute`)
  return response.ok
}
