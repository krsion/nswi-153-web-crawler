import { createContext } from 'react'
import { Execution } from '../services/executions'

interface EC {
  executions: Execution[]
  page: number
  setPage: (v: number) => void
  isNextPage: boolean
}

export const ExecutionsContext = createContext<EC>({
  executions: [],
  page: 1,
  setPage: () => {
    return
  },
  isNextPage: true,
})
