import './App.css'
import { Flex } from '@radix-ui/themes'
import SiteManagement from './site-management/SiteManagement'
import ExecutionManagement from './execution-management/ExecutionManagement'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import Layout from './Layout'
import NoPage from './NoPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route
          path="sites"
          element={
            <Flex direction="column" gap="3">
              <SiteManagement />
            </Flex>
          }
        />
        <Route
          path="executions"
          element={
            <Flex direction="column" gap="3">
              <ExecutionManagement />
            </Flex>
          }
        />
        <Route path="*" element={<NoPage />} />
      </Route>
    </Routes>
  )
}

export default App
