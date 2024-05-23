import { useContext } from 'react'
import { Table } from '@radix-ui/themes'
import { RecordsContext } from './SiteManagementContext'
import { WebsiteRecord } from '../services/website-records'

/**
 * TO DO: add pagination
 */
function WebsiteRecordTable() {
  const { records, urlFilter, labelFilter, tagFilter } =
    useContext(RecordsContext)
  console.log(records)

  if (records === undefined) return <></>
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

  const body = records.map((record) => {
    if (!filterRecord(record)) return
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

export default WebsiteRecordTable
