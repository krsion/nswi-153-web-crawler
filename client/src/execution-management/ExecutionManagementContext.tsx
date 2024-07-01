import { createContext } from 'react'
import { Execution } from '../services/executions'

interface EC {
  executions: Execution[]
  page: number
  setPage: (v: number) => void
  isNextPage: boolean
  filterId?: number
  setFilterId: (v?: number) => void
}

export const ExecutionsContext = createContext<EC>({
  executions: [],
  page: 1,
  setPage: () => {
    return
  },
  isNextPage: true,
  filterId: undefined,
  setFilterId: () => {
    return
  },
})
