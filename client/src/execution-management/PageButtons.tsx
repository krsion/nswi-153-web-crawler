import { useContext } from 'react'
import { ExecutionsContext } from '../context/ExecutionManagementContext'
import { Button, Flex, Text } from '@radix-ui/themes'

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
    <Flex mx="auto" align="center">
      <Button onClick={previousPage} disabled={page < 2} mx="10px">
        Prev
      </Button>
      <Text align="center" mx="15px">
        {page}
      </Text>
      <Button onClick={nextPage} disabled={!isNextPage} mx="10px">
        Next
      </Button>
    </Flex>
  )
}

export default PageButtons
