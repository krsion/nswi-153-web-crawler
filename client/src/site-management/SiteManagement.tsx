import { useEffect, useState } from 'react'
import { getAllRecords, WebsiteRecord } from '../services/website-records'
import { RecordsContext } from './SiteManagementContext'
import WebsiteRecordTable from './WebsiteRecordsTable'
import SortButtons from './SortButtons'
import FilterBar from './FilterBar'

function SiteManagement() {
  const [data, setData] = useState<WebsiteRecord[]>()
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function noFilter(_r: WebsiteRecord) {
    return true
  }
  const [urlFilter, setUrlFilter] = useState<(r: WebsiteRecord) => boolean>(
    () => noFilter
  )
  const [labelFilter, setLabelFilter] = useState<(r: WebsiteRecord) => boolean>(
    () => noFilter
  )
  const [tagFilter, setTagFilter] = useState<(r: WebsiteRecord) => boolean>(
    () => noFilter
  )

  useEffect(() => {
    async function getData() {
      setData(await getAllRecords())
    }
    getData()
  }, [])

  return (
    data && (
      <>
        <RecordsContext.Provider
          value={{
            records: data,
            setRecords: setData,
            urlFilter: urlFilter,
            setUrlFilter: setUrlFilter,
            labelFilter: labelFilter,
            setLabelFilter: setLabelFilter,
            tagFilter: tagFilter,
            setTagFilter: setTagFilter,
          }}
        >
          <WebsiteRecordTable />
          <SortButtons />
          <FilterBar />
        </RecordsContext.Provider>
      </>
    )
  )
}

export default SiteManagement
