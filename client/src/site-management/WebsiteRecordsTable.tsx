import { useContext, useEffect } from 'react'
import { Table } from '@radix-ui/themes'
import {
  PaginationContext,
  RECORDS_PER_PAGE,
  RecordsContext,
} from './SiteManagementContext'
import {
  ExecutionStatus,
  periodicityToString,
  WebsiteRecord,
} from '../services/website-records'
import { DeleteRecordButton, ModifyRecordButton } from './RecordButtons'

interface TableRowProps {
  record: WebsiteRecord
  counter: number
}

function TableRow({ record, counter }: TableRowProps) {
  const { pageNumber } = useContext(PaginationContext)
  const tags = record.tags?.map((tag) => tag.name)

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
      <Table.Cell>{record.isActive ? 'active' : 'inactive'}</Table.Cell>
      <Table.Cell>
        {record.executions !== undefined && record.executions?.length > 0
          ? new Date(
              record.executions[record.executions.length - 1].endTime
            ).toLocaleString()
          : 'No data'}
      </Table.Cell>
      <Table.Cell>
        {record.executions !== undefined && record.executions?.length > 0
          ? ExecutionStatus[
              record.executions[record.executions.length - 1].status
            ]
          : 'No data'}
      </Table.Cell>
      <Table.Cell>{tags?.join(', ')}</Table.Cell>
      <Table.Cell>
        <DeleteRecordButton recordId={record.id} />
      </Table.Cell>
      <Table.Cell>
        <ModifyRecordButton recordId={record.id} />
      </Table.Cell>
    </Table.Row>
  )
}

function WebsiteRecordTable() {
  const { records, urlFilter, labelFilter, tagFilter } =
    useContext(RecordsContext)
  const { pageNumber, setPageNumber, maxPage, setMaxPage } =
    useContext(PaginationContext)

  const header = (
    <>
      <Table.ColumnHeaderCell>URL</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>
        Boundary Regular Expression
      </Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Periodicity (d:hh:mm)</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Label</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Active</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Last execution time</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Last execution status</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Tags</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell></Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell></Table.ColumnHeaderCell>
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
