import './App.css'
import { Flex } from '@radix-ui/themes'
import SiteManagement from './site-management/SiteManagement'
import ExecutionManagement from './execution-management/ExecutionManagement'
import { Route, Routes } from 'react-router-dom'
import About from './About'
import Layout from './Layout'
import NoPage from './NoPage'
import SiteGraph from './site-graph/SiteGraph'
import { SiteGraphContext } from './context/SiteGraphContext'
import { useState } from 'react'

function App() {
  const [activeIds, setActiveIds] = useState(new Set<number>())
  return (
    <Flex direction="column" gap="3">
      <SiteGraphContext.Provider
        value={{ activeIds: activeIds, setActiveIds: setActiveIds }}
      >
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<SiteManagement />} />
            <Route path="executions" element={<ExecutionManagement />} />
            <Route path="graph" element={<SiteGraph />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<NoPage />} />
          </Route>
        </Routes>
      </SiteGraphContext.Provider>
    </Flex>
  )
}

export default App
