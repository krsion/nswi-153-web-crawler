import './App.css'
import { Flex } from '@radix-ui/themes'
import SiteManagement from './site-management/SiteManagement'

function App() {
  return (
    <Flex direction="column" gap="3">
      <SiteManagement />
    </Flex>
  )
}

export default App
