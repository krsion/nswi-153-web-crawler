import { createContext } from 'react'
import { WebsiteRecord } from '../services/website-records'

export type RC = {
  rec: WebsiteRecord[]
  setRec: (x: WebsiteRecord[]) => void
}

export const RecordsContext = createContext<RC>({
  rec: [],
  setRec: () => { },
})
