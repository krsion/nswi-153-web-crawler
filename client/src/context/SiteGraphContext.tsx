import { createContext } from 'react'

interface SG {
  activeIds: Set<number>
  setActiveIds: (v: Set<number>) => void
}

export const SiteGraphContext = createContext<SG>({
  activeIds: new Set(),
  setActiveIds: () => {
    return
  },
})
