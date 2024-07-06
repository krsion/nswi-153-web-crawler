import { Button, Flex, Text } from '@radix-ui/themes'
import { useContext } from 'react'
import { PaginationContext } from '../context/SiteManagementContext'

function PageButtons() {
  const { pageNumber, isNextPage, setPageNumber } =
    useContext(PaginationContext)

  function previousPage() {
    if (pageNumber <= 1) {
      setPageNumber(1)
      return
    }
    setPageNumber(pageNumber - 1)
  }

  function nextPage() {
    if (isNextPage) {
      setPageNumber(pageNumber + 1)
      return
    }
    setPageNumber(pageNumber + 1)
  }

  return (
    <Flex mx="auto" align="center">
      <Button onClick={previousPage} disabled={pageNumber < 2} mx="10px">
        Prev
      </Button>
      <Text align="center" mx="15px">
        {pageNumber}
      </Text>
      <Button onClick={nextPage} disabled={!isNextPage} mx="10px">
        Next
      </Button>
    </Flex>
  )
}

export default PageButtons
