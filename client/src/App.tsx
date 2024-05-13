import { useState } from 'react'
import './App.css'
import { Flex, Text, Button } from '@radix-ui/themes';
import { WebsiteRecordTable } from './WebsiteRecordTable'


function App() {
  const [hello, setHello] = useState<string>('')

  return (
    <>
      <Flex direction="column" gap="2">
        <WebsiteRecordTable />
        <Text>Hello from Radix Themes :)</Text>
        <Button
          onClick={async () => {
            const response = await fetch('/api/hello')
            const data = await response.json()
            setHello(data.message)
          }}
        >Let's go</Button>

      </Flex>
      <p>{hello}</p>
    </>
  )
}

export default App
