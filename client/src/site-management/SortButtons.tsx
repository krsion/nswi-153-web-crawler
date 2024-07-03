import { useContext, useState } from 'react'
import {
  PaginationContext,
  RecordsContext,
} from '../context/SiteManagementContext'
import { Box, Button } from '@radix-ui/themes'

function SortButtons() {
  const { records: records, setRecords: setRecords } =
    useContext(RecordsContext)
  const { setPageNumber } = useContext(PaginationContext)
  const [urlOrder, setUrlOrder] = useState(1)
  const [execOrder, setExecOrder] = useState(1)

  function sortByUrl() {
    const copy = records.sort((a, b) => a.url.localeCompare(b.url) * urlOrder)
    setRecords([...copy])
    setUrlOrder(-1 * urlOrder)
    setPageNumber(1)
  }

  function sortByLastExec() {
    const copy = records.sort((a, b) => {
      if (
        !a.executions ||
        !b.executions ||
        a.executions.length === 0 ||
        b.executions.length === 0
      )
        return 1
      const aTime = new Date(a.executions[a.executions.length - 1].endTime)
      const bTime = new Date(b.executions[b.executions.length - 1].endTime)
      return (bTime.getTime() - aTime.getTime()) * execOrder
    })
    setRecords([...copy])
    setExecOrder(-1 * execOrder)
    setPageNumber(1)
  }

  return (
    <Box>
      <Button onClick={sortByUrl}>Sort by URL</Button>
      <Button onClick={sortByLastExec}>Sort by Last Execution</Button>
    </Box>
  )
}

export default SortButtons
