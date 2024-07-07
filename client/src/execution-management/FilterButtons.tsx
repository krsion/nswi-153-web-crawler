import { useContext } from 'react'
import { ExecutionsContext } from '../context/ExecutionManagementContext'
import { Box, Button } from '@radix-ui/themes'

interface FilterRecordProps {
  id: number
}

export function FilterRecord({ id }: FilterRecordProps) {
  const { filterId, setFilterId } = useContext(ExecutionsContext)

  function onClick() {
    if (filterId !== id) setFilterId(id)
  }

  return <Button onClick={onClick}>Filter this website</Button>
}

export function ResetFilter() {
  const { setFilterId } = useContext(ExecutionsContext)

  function onClick() {
    setFilterId(undefined)
  }

  return (
    <Box mx="auto">
      <Button onClick={onClick}>Reset filter</Button>
    </Box>
  )
}
