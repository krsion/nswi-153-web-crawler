import { Button } from '@radix-ui/themes'
import { useContext } from 'react'
import { RecordsContext } from './SiteManagementContext'
import { deleteRecord } from '../services/website-records'

interface DeleteRecordButton {
  recordId: number
}

export function DeleteRecordButton({ recordId }: DeleteRecordButton) {
  const { records, setRecords } = useContext(RecordsContext)

  async function deleteOnClick() {
    const success = await deleteRecord(recordId)
    if (success) setRecords(records.filter((r) => r.id !== recordId))
  }

  return <Button onClick={deleteOnClick}>Delete</Button>
}

export function ModifyRecordButton() {
  return <Button></Button>
}

export function AddRecordButton() {
  return <Button></Button>
}
