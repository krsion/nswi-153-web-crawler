import { Box, Table } from '@radix-ui/themes'
import { Execution } from '../services/executions'
import { useContext } from 'react'
import { ExecutionsContext } from '../context/ExecutionManagementContext'
import { FilterRecord } from './FilterButtons'

interface TableRowProps {
  execution: Execution
}

function TableRow({ execution }: TableRowProps) {
  return (
    <Table.Row>
      <Table.Cell>{execution.websiteRecordLabel}</Table.Cell>
      <Table.Cell>{execution.status}</Table.Cell>
      <Table.Cell>{new Date(execution.startTime).toLocaleString()}</Table.Cell>
      <Table.Cell>
        {execution.endTime && new Date(execution.endTime).toLocaleString()}
      </Table.Cell>
      <Table.Cell>{execution.sitesCrawled}</Table.Cell>
      <Table.Cell>
        <FilterRecord id={execution.websiteId} />
      </Table.Cell>
    </Table.Row>
  )
}

function ExecutionTable() {
  const { executions } = useContext(ExecutionsContext)
  const header = (
    <>
      <Table.ColumnHeaderCell>Website record label</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Start time</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>End time</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell>Sites crawled</Table.ColumnHeaderCell>
      <Table.ColumnHeaderCell></Table.ColumnHeaderCell>
    </>
  )

  const body = []
  for (const execution of executions) {
    body.push(<TableRow execution={execution} key={execution.id} />)
  }

  return (
    <Box minHeight="620px">
      <Table.Root>
        <Table.Header>
          <Table.Row>{header}</Table.Row>
        </Table.Header>
        <Table.Body>{body}</Table.Body>
      </Table.Root>
    </Box>
  )
}

export default ExecutionTable
