import { useState, useEffect } from 'react'
import { Execution, getExecutions } from '../services/executions'
import ExecutionTable from './ExecutionsTable'
import { ExecutionsContext } from './ExecutionManagementContext'

function ExecutionManagement() {
  const [data, setData] = useState<Execution[]>()
  const [page, setPage] = useState(1)
  const [isNextPage, setNextPage] = useState(true)

  useEffect(() => {
    async function getData() {
      setData(await getExecutions(page))
      setNextPage((await getExecutions(page + 1)).length > 0)
    }
    getData()
  }, [page])

  return (
    data && (
      <>
        <ExecutionsContext.Provider
          value={{
            executions: data,
            page: page,
            setPage: setPage,
            isNextPage: isNextPage,
          }}
        >
          <ExecutionTable />
        </ExecutionsContext.Provider>
      </>
    )
  )
}

export default ExecutionManagement
