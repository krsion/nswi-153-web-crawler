import { useState, useEffect } from 'react'
import { Execution, getExecutions } from '../services/executions'
import ExecutionTable from './ExecutionsTable'
import { ExecutionsContext } from '../context/ExecutionManagementContext'
import { ResetFilter } from './FilterButtons'
import PageButtons from './PageButtons'

function ExecutionManagement() {
  const [data, setData] = useState<Execution[]>()
  const [page, setPage] = useState(1)
  const [isNextPage, setNextPage] = useState(true)
  const [filterId, setFilterId] = useState<number>()
  const pageSize = 15

  useEffect(() => {
    async function getData() {
      setData(await getExecutions(page, pageSize, filterId))
      setNextPage(
        (await getExecutions(page + 1, pageSize, filterId)).length > 0
      )
    }
    getData()
  }, [page, filterId])

  return (
    data && (
      <>
        <ExecutionsContext.Provider
          value={{
            executions: data,
            page: page,
            setPage: setPage,
            isNextPage: isNextPage,
            filterId: filterId,
            setFilterId: setFilterId,
          }}
        >
          <ExecutionTable />
          <PageButtons />
          <ResetFilter />
        </ExecutionsContext.Provider>
      </>
    )
  )
}

export default ExecutionManagement
