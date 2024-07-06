import { createContext } from 'react'
import {
  FilterType,
  SortType,
  WebsiteRecord,
} from '../services/website-records'

export interface RC {
  records: WebsiteRecord[]
  setRecords: (x: WebsiteRecord[]) => void
  filter: string | undefined
  setFilter: (v: string | undefined) => void
  filterType: FilterType | undefined
  setFilterType: (v: FilterType | undefined) => void
  sortAsc: boolean
  setSortAsc: (v: boolean) => void
  sortBy: SortType
  setSortBy: (v: SortType) => void
}

export const RecordsContext = createContext<RC>({
  records: [],
  setRecords: () => {
    return
  },
  filter: undefined,
  setFilter: () => {},
  filterType: undefined,
  setFilterType: () => {},
  sortAsc: true,
  setSortAsc: () => {},
  sortBy: SortType.Id,
  setSortBy: () => {},
})

export const RECORDS_PER_PAGE = 10

export interface PC {
  pageNumber: number
  isNextPage: boolean
  setPageNumber: (p: number) => void
  setNextPage: (p: boolean) => void
}

export const PaginationContext = createContext<PC>({
  pageNumber: 1,
  isNextPage: true,
  setPageNumber: () => {
    return
  },
  setNextPage: () => {
    return
  },
})
