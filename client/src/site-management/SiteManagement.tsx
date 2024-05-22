import { useEffect, useState } from 'react'
import { getAllRecords, WebsiteRecord } from '../services/website-records'
import { RecordsContext } from './SiteManagementContext'
import WebsiteRecordTable, { SortButtons } from './WebsiteRecordsTable'

/**
 * TO DO: add filtering, possibly by introducing another state for data to show
 */
function SiteManagement() {
  const [data, setData] = useState<WebsiteRecord[]>()

  useEffect(() => {
    async function getData() {
      setData(await getAllRecords())
    }
    getData()
  }, [])

  return (
    data && (
      <>
        <RecordsContext.Provider value={{ rec: data, setRec: setData }}>
          <WebsiteRecordTable />
          <SortButtons />
        </RecordsContext.Provider>
      </>
    )
  )
}

export default SiteManagement
