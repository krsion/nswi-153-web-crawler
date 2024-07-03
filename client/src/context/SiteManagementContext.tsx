import { createContext } from 'react'
import { WebsiteRecord } from '../services/website-records'

export interface RC {
  records: WebsiteRecord[]
  setRecords: (x: WebsiteRecord[]) => void
  urlFilter: (r: WebsiteRecord) => boolean
  setUrlFilter: React.Dispatch<
    React.SetStateAction<(r: WebsiteRecord) => boolean>
  >
  labelFilter: (r: WebsiteRecord) => boolean
  setLabelFilter: React.Dispatch<
    React.SetStateAction<(r: WebsiteRecord) => boolean>
  >
  tagFilter: (r: WebsiteRecord) => boolean
  setTagFilter: React.Dispatch<
    React.SetStateAction<(r: WebsiteRecord) => boolean>
  >
}

export const RecordsContext = createContext<RC>({
  records: [],
  setRecords: () => {
    return
  },
  urlFilter: () => true,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  setUrlFilter: () => (_r: WebsiteRecord) => true,
  labelFilter: () => true,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  setLabelFilter: () => (_r: WebsiteRecord) => true,
  tagFilter: () => true,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  setTagFilter: () => (_r: WebsiteRecord) => true,
})

export const RECORDS_PER_PAGE = 10

export interface PC {
  pageNumber: number
  maxPage: number
  setPageNumber: (p: number) => void
  setMaxPage: (p: number) => void
}

export const PaginationContext = createContext<PC>({
  pageNumber: 1,
  maxPage: 1,
  setPageNumber: () => {
    return
  },
  setMaxPage: () => {
    return
  },
})
