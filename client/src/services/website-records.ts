interface Tag {
  id: number
  name?: string
  websiteRecords?: []
}

export enum ExecutionStatus {
  InProgress,
  Success,
  ServerError,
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
  crawledWebsites?: []
  executions?: Execution[]
}

export function periodicityToString(day: number, hour: number, minute: number) {
  function addLeadingZero(x: number) {
    if (x < 10) return '0' + x.toString()
    else return x.toString()
  }
  return (
    day.toString() + ':' + addLeadingZero(hour) + ':' + addLeadingZero(minute)
  )
}

// probably won't need this
/*interface WebsiteRecordView {
  Record: WebsiteRecord,
  LastExecutionTime: number,
  LastExecutionStatus: ExecutionStatus
}*/

export async function getAllRecords(): Promise<WebsiteRecord[]> {
  const response = await fetch('./api/WebsiteRecords')
  const data = await response.json()
  /*const data = JSON.parse(
    '[{"id":10,"url":"https://google.com/xd","boundaryRegExp":".*","periodicityMinute":1,"periodicityHour":0,"periodicityDay":0,"label":"d","isActive":true,"tags":null,"crawledWebsites":[],"executions":[{"status":1,"endTime":"2024-06-17 14:24:28.141808+00"}]},{"id":15,"url":"https://google.com/xd","boundaryRegExp":".*","periodicityMinute":1,"periodicityHour":0,"periodicityDay":0,"label":"d","isActive":true,"tags":null,"crawledWebsites":[],"executions":[{"status":1,"test":0,"endTime":"2023-06-17 14:24:28.141808+00"}]},{"id":3,"url":"https://webik.ms.mff.cuni.cz/nswi153/","boundaryRegExp":"https:\\/\\/webik.ms.mff.cuni.cz\\/nswi153.*","periodicityMinute":1,"periodicityHour":0,"periodicityDay":0,"label":"ExecutorTest-Active","isActive":true,"tags":null,"crawledWebsites":[],"executions":[]},{"id":14,"url":"https://google.com/xd","boundaryRegExp":".*","periodicityMinute":1,"periodicityHour":0,"periodicityDay":0,"label":"d","isActive":true,"tags":null,"crawledWebsites":[],"executions":[]},{"id":4,"url":"https://mff.cuni.cz/","boundaryRegExp":"https:\\/\\/webik.ms.mff.cuni.cz\\/nswi153.*","periodicityMinute":1,"periodicityHour":0,"periodicityDay":0,"label":"ExecutorTest-Inactive","isActive":false,"tags":null,"crawledWebsites":[],"executions":[]}]'
  )*/
  console.log(data)
  return data
}

export async function addRecord(
  url: string,
  regExp: string,
  periodicity: number,
  label: string,
  active: boolean,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _tags: string[] | undefined
): Promise<null | WebsiteRecord> {
  // TO DO: figure out how to send tags data, check if sending data correctly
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
    tags: [],
  }
  //console.log(JSON.stringify(record))

  const response = await fetch('./api/WebsiteRecords', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(record),
  })
  if (response.ok) return response.json()
  //console.log(await response.text())
  return null
}

export async function updateRecord(
  id: number,
  url: string,
  regExp: string,
  periodicity: number,
  label: string,
  active: boolean,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _tags: string[] | undefined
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
    tags: [],
  }
  console.log(record)

  const response = await fetch(`./api/WebsiteRecords/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(record),
  })
  if (response.ok) return record
  return null
}

export async function deleteRecord(id: number): Promise<boolean> {
  const response = await fetch(`./api/WebsiteRecords/${id}`, {
    method: 'DELETE',
  })
  return response.ok
}
