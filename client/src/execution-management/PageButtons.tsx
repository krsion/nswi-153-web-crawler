import { useContext } from 'react'
import { ExecutionsContext } from '../context/ExecutionManagementContext'
import { Box, Button, Text } from '@radix-ui/themes'

function PageButtons() {
  const { page, setPage, isNextPage } = useContext(ExecutionsContext)

  function previousPage() {
    if (page <= 1) {
      setPage(1)
      return
    }
    setPage(page - 1)
  }

  function nextPage() {
    if (isNextPage) setPage(page + 1)
  }

  return (
    <Box>
      <Button onClick={previousPage} disabled={page < 2}>
        Prev
      </Button>
      <Text>{page}</Text>
      <Button onClick={nextPage} disabled={!isNextPage}>
        Next
      </Button>
    </Box>
  )
}

export default PageButtons
