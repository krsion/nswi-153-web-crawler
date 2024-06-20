import './App.css'
import { Flex } from '@radix-ui/themes'
import SiteManagement from './site-management/SiteManagement'
import ExecutionManagement from './execution-management/ExecutionManagement'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/">
          <Route index element={<Home />} />
          <Route
            path="site"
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
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
