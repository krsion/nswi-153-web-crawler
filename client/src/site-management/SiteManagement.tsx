import { useEffect, useState } from 'react'
import { getAllRecords, WebsiteRecord } from '../services/website-records'
import WebsiteRecordTable from './WebsiteRecordsTable'

function SiteManagement() {
  const [data, setData] = useState<WebsiteRecord[]>()
  useEffect(() => {
    async function getData() {
      setData(await getAllRecords())
    }
    getData()
  }, [])
  return data && <WebsiteRecordTable records={data} />
}

export default SiteManagement