import { useContext, useState } from 'react'
import {
  PaginationContext,
  RecordsContext,
} from '../context/SiteManagementContext'
import { Box, Button } from '@radix-ui/themes'
import { SortType } from '../services/website-records'
import {
  CaretDownIcon,
  CaretSortIcon,
  CaretUpIcon,
} from '@radix-ui/react-icons'

enum Order {
  asc = 0,
  desc = 1,
  no = 2,
}

function SortButtons() {
  const { setSortAsc, setSortBy } = useContext(RecordsContext)
  const { setPageNumber } = useContext(PaginationContext)
  const [urlOrder, setUrlOrder] = useState(Order.no)
  const [execOrder, setExecOrder] = useState(Order.no)

  function sortByUrl() {
    setExecOrder(Order.no)
    switch (urlOrder) {
      case Order.asc:
        setSortAsc(false)
        setSortBy(SortType.Url)
        setUrlOrder(Order.desc)
        break
      case Order.desc:
        setSortAsc(true)
        setSortBy(SortType.Id)
        setUrlOrder(Order.no)
        break
      case Order.no:
        setSortAsc(true)
        setSortBy(SortType.Url)
        setUrlOrder(Order.asc)
        break
    }
    console.log(Order[urlOrder], Order[execOrder])
    setPageNumber(1)
  }

  function sortByLastExec() {
    setUrlOrder(Order.no)
    switch (execOrder) {
      case Order.asc:
        setSortAsc(false)
        setSortBy(SortType.Execution)
        setExecOrder(Order.desc)
        break
      case Order.desc:
        setSortAsc(true)
        setSortBy(SortType.Id)
        setExecOrder(Order.no)
        break
      case Order.no:
        setSortAsc(true)
        setSortBy(SortType.Execution)
        setExecOrder(Order.asc)
        break
    }
    console.log(Order[urlOrder], Order[execOrder])
    setPageNumber(1)
  }

  function assignIcon(order: Order) {
    switch (order) {
      case Order.asc:
        return <CaretDownIcon />
      case Order.desc:
        return <CaretUpIcon />
      case Order.no:
        return <CaretSortIcon />
    }
  }

  return (
    <Box>
      <Button onClick={sortByUrl} mx="1">
        {assignIcon(urlOrder)}
        Sort by URL
      </Button>
      <Button onClick={sortByLastExec} mx="1">
        {assignIcon(execOrder)}
        Sort by Last Execution
      </Button>
    </Box>
  )
}

export default SortButtons
