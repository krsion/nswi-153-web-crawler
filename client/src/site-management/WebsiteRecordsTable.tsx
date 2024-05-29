import { useContext, useEffect } from 'react'
import { Table } from '@radix-ui/themes'
import {
  PaginationContext,
  RECORDS_PER_PAGE,
  RecordsContext,
} from './SiteManagementContext'
import { WebsiteRecord } from '../services/website-records'
import { DeleteRecordButton } from './RecordButtons'

interface TableRowProps {
  record: WebsiteRecord
  counter: number
}

function TableRow({ record, counter }: TableRowProps) {
  const { pageNumber } = useContext(PaginationContext)
  const tags = record.tags?.map((tag) => tag.name)

  function periodicityToString(day: number, hour: number, minute: number) {
    function addLeadingZero(x: number) {
      if (x < 10) return '0' + x.toString()
      else return x.toString()
    }
    return (
      day.toString() + ':' + addLeadingZero(hour) + ':' + addLeadingZero(minute)
    )
  }
  return (
    <Table.Row
      hidden={Math.floor(counter / RECORDS_PER_PAGE) !== pageNumber - 1}
    >
      <Table.Cell>{record.url}</Table.Cell>
      <Table.Cell>{record.boundaryRegExp}</Table.Cell>
      <Table.Cell>
        {periodicityToString(
          record.periodicityDay,
          record.periodicityHour,
          record.periodicityMinute
        )}
      </Table.Cell>
      <Table.Cell>{record.label}</Table.Cell>
      {record.active !== undefined && (
        <Table.Cell>{record.active ? 'active' : 'inactive'}</Table.Cell>
      )}
      <Table.Cell>{tags}</Table.Cell>
      <Table.Cell>
        <DeleteRecordButton recordId={record.id} />
      </Table.Cell>
    </Table.Row>
  )
}

/**
 * TO DO: add delete record, add modify record, add create record
 */
function WebsiteRecordTable() {
  const { records, urlFilter, labelFilter, tagFilter } =
    useContext(RecordsContext)
  const { pageNumber, setPageNumber, maxPage, setMaxPage } =
    useContext(PaginationContext)

  console.log(records)

  const header = (
    <>
      <Table.ColumnHeaderCell>URL</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>
        Boundary Regular Expression
      </Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Periodicity (d:hh:mm)</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Label</Table.ColumnHeaderCell>
      {records[0].active !== undefined && (
        <Table.ColumnHeaderCell>Active</Table.ColumnHeaderCell>
      )}
      {false && ( // prepare for future
        <Table.ColumnHeaderCell>Last execution</Table.ColumnHeaderCell>
      )}
      <Table.ColumnHeaderCell>Tags</Table.ColumnHeaderCell>
    </>
  )

  function filterRecord(r: WebsiteRecord) {
    return urlFilter(r) && labelFilter(r) && tagFilter(r)
  }

  const body = []
  let counter = 0
  for (const record of records) {
    if (!filterRecord(record)) continue
    body.push(<TableRow record={record} counter={counter} key={record.id} />)
    ++counter
  }

  useEffect(() => {
    setMaxPage(Math.max(Math.ceil(body.length / RECORDS_PER_PAGE), 1))
    if (pageNumber > maxPage) setPageNumber(pageNumber - 1)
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
