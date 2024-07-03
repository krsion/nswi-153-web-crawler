import { Box, Button, Text } from '@radix-ui/themes'
import { useContext } from 'react'
import { PaginationContext } from '../context/SiteManagementContext'

function PageButtons() {
  const { pageNumber, maxPage, setPageNumber } = useContext(PaginationContext)

  function previousPage() {
    if (pageNumber <= 1) {
      setPageNumber(1)
      return
    }
    setPageNumber(pageNumber - 1)
  }

  function nextPage() {
    if (pageNumber >= maxPage) {
      setPageNumber(maxPage)
      return
    }
    setPageNumber(pageNumber + 1)
  }

  return (
    <Box>
      <Button onClick={previousPage} disabled={pageNumber < 2}>
        Prev
      </Button>
      <Text>{pageNumber}</Text>
      <Button
        onClick={nextPage}
        disabled={pageNumber === maxPage || maxPage === 1}
      >
        Next
      </Button>
    </Box>
  )
}

export default PageButtons
