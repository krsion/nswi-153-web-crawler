import { Table } from "@radix-ui/themes"
import { WebsiteRecord } from "../services/website-records"

interface WRTableProps {
  records: WebsiteRecord[] | undefined
}

/**
 * TO DO: add pagination and sorting
 */
function WebsiteRecordTable({ records }: WRTableProps) {
  if (records === undefined)
    return (<></>)
  const header = []
  for (const property in records[0]) {
    if (property !== 'id')
      header.push(
        <Table.ColumnHeaderCell key={property}>{property}</Table.ColumnHeaderCell>
      )
  }

  const body = records.map(record => {
    const tags = record.tags?.map(tag => tag.name)
    return (
      <Table.Row key={record.id}>
        <Table.Cell>{record.url}</Table.Cell>
        <Table.Cell>{record.boundaryRegExp}</Table.Cell>
        <Table.Cell>{record.periodicityDay}</Table.Cell>
        <Table.Cell>{record.periodicityHour}</Table.Cell>
        <Table.Cell>{record.periodicityMinute}</Table.Cell>
        <Table.Cell>{record.label}</Table.Cell>
        {record.active !== undefined && <Table.Cell>{record.active ? 'active' : 'inactive'}</Table.Cell>}
        <Table.Cell>{tags}</Table.Cell>
      </Table.Row>
    )
  })

  return (
    <Table.Root>
      <Table.Header>
        <Table.Row>
          {header}
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {body}
      </Table.Body>
    </Table.Root>
  )
}

export default WebsiteRecordTable