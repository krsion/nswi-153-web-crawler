import { useEffect, useState } from 'react'
import {
  FilterType,
  getAllRecords,
  PAGE_SIZE,
  SortType,
  WebsiteRecord,
} from '../services/website-records'
import {
  PaginationContext,
  RecordsContext,
} from '../context/SiteManagementContext'
import WebsiteRecordTable from './WebsiteRecordsTable'
import SortButtons from './SortButtons'
import FilterBar from './FilterBar'
import PageButtons from './PageButtons'
import { AddRecordButton } from './RecordButtons'

function SiteManagement() {
  const [data, setData] = useState<WebsiteRecord[]>()
  const [page, setPage] = useState(1)
  const [isNextPage, setNextPage] = useState(true)

  const [filter, setFilter] = useState<string>()
  const [filterBy, setFilterBy] = useState<FilterType>()
  const [sortAsc, setSortAsc] = useState(true)
  const [sortBy, setSortBy] = useState(SortType.Id)

  useEffect(() => {
    async function getData() {
      setData(
        await getAllRecords(page, sortAsc, sortBy, filter, filterBy, PAGE_SIZE)
      )
      setNextPage(
        (
          await getAllRecords(
            page + 1,
            sortAsc,
            sortBy,
            filter,
            filterBy,
            PAGE_SIZE
          )
        ).length > 0
      )
    }
    getData()
  }, [filter, filterBy, page, sortAsc, sortBy])

  return (
    data && (
      <>
        <RecordsContext.Provider
          value={{
            records: data,
            setRecords: setData,
            filter: filter,
            setFilter: setFilter,
            filterType: filterBy,
            setFilterType: setFilterBy,
            sortAsc,
            setSortAsc,
            sortBy,
            setSortBy,
          }}
        >
          <PaginationContext.Provider
            value={{
              pageNumber: page,
              isNextPage: isNextPage,
              setPageNumber: setPage,
              setNextPage: setNextPage,
            }}
          >
            <WebsiteRecordTable />
            <SortButtons />
            <PageButtons />
            <FilterBar />
            <AddRecordButton />
          </PaginationContext.Provider>
        </RecordsContext.Provider>
      </>
    )
  )
}

export default SiteManagement
