import { createContext } from 'react'
import { Execution } from '../services/executions'

interface EC {
  executions: Execution[]
  page: number
  setPage: React.Dispatch<React.SetStateAction<number>>
  isNextPage: boolean
  filterId?: number
  setFilterId: React.Dispatch<React.SetStateAction<number | undefined>>
}

export const ExecutionsContext = createContext<EC>({
  executions: [],
  page: 1,
  setPage: () => {},
  isNextPage: true,
  filterId: undefined,
  setFilterId: () => {},
})
