import { useContext, useState } from 'react'
import { RecordsContext } from './SiteManagementContext'
import { Box, Button } from '@radix-ui/themes'

function SortButtons() {
  const { records: records, setRecords: setRecords } =
    useContext(RecordsContext)
  const [urlOrder, setUrlOrder] = useState(1)
  // const [execOrder, setExecOrder] = useState(1) ready for changes

  function sortByUrl() {
    const copy = records.sort((a, b) => a.url.localeCompare(b.url) * urlOrder)
    setRecords([...copy])
    setUrlOrder(-1 * urlOrder)
  }
  /**
   * TO DO: add functionality (after BE API changes)
   */
  function sortByLastExec() {
    const copy = records
    setRecords([...copy])
  }

  return (
    <Box>
      <Button onClick={sortByUrl}>Sort by URL</Button>
      <Button onClick={sortByLastExec}>Sort by Last Execution</Button>
    </Box>
  )
}

export default SortButtons
