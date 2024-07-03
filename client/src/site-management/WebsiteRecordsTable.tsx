import { useContext, useEffect } from 'react'
import { Checkbox, Table } from '@radix-ui/themes'
import {
  PaginationContext,
  RECORDS_PER_PAGE,
  RecordsContext,
} from '../context/SiteManagementContext'
import {
  // ExecutionStatus,
  periodicityToString,
  WebsiteRecord,
} from '../services/website-records'
import {
  DeleteRecordButton,
  ModifyRecordButton,
  ExecuteRecordButton,
} from './RecordButtons'
import { SiteGraphContext } from '../context/SiteGraphContext'

interface TableRowProps {
  record: WebsiteRecord
  counter: number
}

function TableRow({ record, counter }: TableRowProps) {
  const { pageNumber } = useContext(PaginationContext)
  const { activeIds, setActiveIds } = useContext(SiteGraphContext)

  return (
    <Table.Row
      hidden={Math.floor(counter / RECORDS_PER_PAGE) !== pageNumber - 1}
    >
      <Table.Cell>
        <Checkbox
          checked={activeIds.has(record.id)}
          onClick={() => {
            if (!activeIds.has(record.id)) {
              const cp = new Set(activeIds)
              cp.add(record.id)
              setActiveIds(cp)
            } else {
              const cp = new Set(activeIds)
              cp.delete(record.id)
              setActiveIds(cp)
            }
          }}
        />
      </Table.Cell>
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
        {record.lastExecutionStartDate
          ? new Date(record.lastExecutionStartDate).toLocaleString()
          : 'No data'}
      </Table.Cell>
      <Table.Cell>
        {record.lastExecutionStatus ? record.lastExecutionStatus : 'No data'}
      </Table.Cell>
      <Table.Cell>{record.tags?.join(', ')}</Table.Cell>
      <Table.Cell>
        <DeleteRecordButton recordId={record.id} />
      </Table.Cell>
      <Table.Cell>
        <ModifyRecordButton recordId={record.id} />
      </Table.Cell>
      <Table.Cell>
        <ExecuteRecordButton recordId={record.id} />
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
      <Table.ColumnHeaderCell>See in graph</Table.ColumnHeaderCell>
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
    <Table.Root size="1">
      <Table.Header>
        <Table.Row>{header}</Table.Row>
      </Table.Header>
      <Table.Body>{body}</Table.Body>
    </Table.Root>
  )
}

export default WebsiteRecordTable
