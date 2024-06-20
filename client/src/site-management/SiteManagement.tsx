import { useEffect, useState } from 'react'
import { getAllRecords, WebsiteRecord } from '../services/website-records'
import { PaginationContext, RecordsContext } from './SiteManagementContext'
import WebsiteRecordTable from './WebsiteRecordsTable'
import SortButtons from './SortButtons'
import FilterBar from './FilterBar'
import PageButtons from './PageButtons'
import { AddRecordButton } from './RecordButtons'
import SiteGraph from './SiteGraph'

function SiteManagement() {
  const [data, setData] = useState<WebsiteRecord[]>()
  const [page, setPage] = useState(1)
  const [maxPage, setMaxPage] = useState(1)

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
          <PaginationContext.Provider
            value={{
              pageNumber: page,
              maxPage: maxPage,
              setPageNumber: setPage,
              setMaxPage: setMaxPage,
            }}
          >
            <WebsiteRecordTable />
            <SortButtons />
            <PageButtons />
            <FilterBar />
            <AddRecordButton />
            <SiteGraph />
          </PaginationContext.Provider>
        </RecordsContext.Provider>
      </>
    )
  )
}

export default SiteManagement
