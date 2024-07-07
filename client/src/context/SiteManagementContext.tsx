import { createContext } from 'react'
import {
  FilterType,
  SortType,
  WebsiteRecord,
} from '../services/website-records'

export interface RC {
  records: WebsiteRecord[]
  setRecords: React.Dispatch<React.SetStateAction<WebsiteRecord[]>>
  filter: string | undefined
  setFilter: React.Dispatch<React.SetStateAction<string | undefined>>
  filterType: FilterType | undefined
  setFilterType: React.Dispatch<React.SetStateAction<FilterType | undefined>>
  sortAsc: boolean
  setSortAsc: React.Dispatch<React.SetStateAction<boolean>>
  sortBy: SortType
  setSortBy: React.Dispatch<React.SetStateAction<SortType>>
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
  setPageNumber: React.Dispatch<React.SetStateAction<number>>
  setNextPage: React.Dispatch<React.SetStateAction<boolean>>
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
