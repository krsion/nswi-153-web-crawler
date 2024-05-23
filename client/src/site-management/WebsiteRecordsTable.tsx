import { useContext, useEffect } from 'react'
import { Table } from '@radix-ui/themes'
import { PaginationContext, RecordsContext } from './SiteManagementContext'
import { WebsiteRecord } from '../services/website-records'

/**
 * TO DO: add delete record, add modify record, add create record
 */
function WebsiteRecordTable() {
  const { records, urlFilter, labelFilter, tagFilter } =
    useContext(RecordsContext)
  const { pageNumber, setMaxPage } = useContext(PaginationContext)
  const recordsPerPage = 10
  console.log(records)

  const header = []
  for (const property in records[0]) {
    if (property !== 'id')
      header.push(
        <Table.ColumnHeaderCell key={property}>
          {property}
        </Table.ColumnHeaderCell>
      )
  }

  function filterRecord(r: WebsiteRecord) {
    return urlFilter(r) && labelFilter(r) && tagFilter(r)
  }

  const body = []
  let counter = 0
  for (const record of records) {
    if (!filterRecord(record)) continue
    const tags = record.tags?.map((tag) => tag.name)
    body.push(
      <Table.Row
        key={record.id}
        hidden={Math.floor(counter / recordsPerPage) !== pageNumber - 1}
      >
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
    ++counter
  }

  useEffect(() => setMaxPage(Math.ceil(body.length / recordsPerPage)))

  return (
    <Table.Root>
      <Table.Header>
        <Table.Row>{header}</Table.Row>
      </Table.Header>
      <Table.Body>{body}</Table.Body>
    </Table.Root>
  )
}

export default WebsiteRecordTable
