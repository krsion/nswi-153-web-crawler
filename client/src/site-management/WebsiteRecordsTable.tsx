import { useContext, useState } from 'react'
import { Table } from '@radix-ui/themes'
import { Box, Button } from '@radix-ui/themes'
import { RecordsContext } from './SiteManagementContext'

/**
 * TO DO: add pagination
 */
function WebsiteRecordTable() {
  const { rec } = useContext(RecordsContext)
  console.log(rec)

  if (rec === undefined) return <></>
  const header = []
  for (const property in rec[0]) {
    if (property !== 'id')
      header.push(
        <Table.ColumnHeaderCell key={property}>
          {property}
        </Table.ColumnHeaderCell>
      )
  }

  const body = rec.map((record) => {
    const tags = record.tags?.map((tag) => tag.name)
    return (
      <Table.Row key={record.id}>
        <Table.Cell>{record.url}</Table.Cell>
        <Table.Cell>{record.boundaryRegExp}</Table.Cell>
        <Table.Cell>{record.periodicityDay}</Table.Cell>
        <Table.Cell>{record.periodicityHour}</Table.Cell>
        <Table.Cell>{record.periodicityMinute}</Table.Cell>
        <Table.Cell>{record.label}</Table.Cell>
        {record.active !== undefined && (
          <Table.Cell>{record.active ? 'active' : 'inactive'}</Table.Cell>
        )}
        <Table.Cell>{tags}</Table.Cell>
      </Table.Row>
    )
  })

  return (
    <Table.Root>
      <Table.Header>
        <Table.Row>{header}</Table.Row>
      </Table.Header>
      <Table.Body>{body}</Table.Body>
    </Table.Root>
  )
}

export function SortButtons() {
  const { rec, setRec } = useContext(RecordsContext)
  const [urlOrder, setUrlOrder] = useState(1)
  // const [execOrder, setExecOrder] = useState(1) ready for changes

  function sortByUrl() {
    const copy = rec.sort((a, b) => a.url.localeCompare(b.url) * urlOrder)
    setRec([...copy])
    setUrlOrder(-1 * urlOrder)
  }
  /**
   * TO DO: add functionality (after BE API changes)
   */
  function sortByLastExec() {
    const copy = rec
    setRec([...copy])
  }

  return (
    <Box>
      <Button onClick={sortByUrl}>Sort by URL</Button>
      <Button onClick={sortByLastExec}>Sort by Last Execution</Button>
    </Box>
  )
}

export default WebsiteRecordTable
