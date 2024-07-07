import { createContext } from 'react'

interface SG {
  activeIds: Set<number>
  setActiveIds: React.Dispatch<React.SetStateAction<Set<number>>>
}

export const SiteGraphContext = createContext<SG>({
  activeIds: new Set(),
  setActiveIds: () => {},
})
