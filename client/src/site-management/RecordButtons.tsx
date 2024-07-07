import {
  Box,
  Button,
  Dialog,
  Flex,
  Heading,
  Radio,
  Text,
  TextField,
} from '@radix-ui/themes'
import { FormEvent, useContext, useState } from 'react'
import {
  PaginationContext,
  RecordsContext,
} from '../context/SiteManagementContext'
import {
  addRecord,
  executeRecord,
  deleteRecord,
  periodicityToString,
  updateRecord,
  WebsiteRecord,
  PAGE_SIZE,
} from '../services/website-records'

interface DeleteRecordButtonProps {
  recordId: number
}

export function DeleteRecordButton({ recordId }: DeleteRecordButtonProps) {
  const { records, setRecords } = useContext(RecordsContext)
  const { pageNumber, setPageNumber } = useContext(PaginationContext)

  async function deleteOnClick() {
    const success = await deleteRecord(recordId)
    if (success) {
      if (records.filter((r) => r.id !== recordId).length == 0)
        setPageNumber(Math.max(pageNumber - 1, 1))
      setRecords(records.filter((r) => r.id !== recordId))
    }
  }

  return (
    <Button color="red" onClick={deleteOnClick}>
      Delete
    </Button>
  )
}

type Error = [boolean, string]

interface RecordDialogProps {
  err: Error
  open: boolean
  setOpen: (value: boolean) => void
  record: WebsiteRecord | null
  changeUrl: (event: FormEvent<HTMLInputElement>) => void
  changeRegExp: (event: FormEvent<HTMLInputElement>) => void
  changePeriodicity: (event: FormEvent<HTMLInputElement>) => void
  changeLabel: (event: FormEvent<HTMLInputElement>) => void
  changeActive: (event: FormEvent<HTMLInputElement>) => void
  changeTags: (event: FormEvent<HTMLInputElement>) => void
  sendData: () => void
  buttonName: string
  dialogName: string
  close: () => void
}

function RecordDialog({
  err,
  open,
  setOpen,
  record,
  changeUrl,
  changeRegExp,
  changePeriodicity,
  changeLabel,
  changeActive,
  changeTags,
  sendData,
  buttonName,
  dialogName,
  close,
}: RecordDialogProps) {
  function assignColor(name: string) {
    switch (name) {
      case 'Edit':
        return 'orange'
      case 'New record':
        return 'green'
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger>
        <Button color={assignColor(buttonName)}>{buttonName}</Button>
      </Dialog.Trigger>
      <Dialog.Content maxWidth="450px">
        <Dialog.Title>{dialogName}</Dialog.Title>
        <Flex direction="column" gap="3" minHeight="500px">
          <SimpleTextField
            name="Website URL"
            placeholder="Enter website URL"
            defaultValue={
              record ? (record.url !== '' ? record.url : undefined) : undefined
            }
            type="url"
            onInput={changeUrl}
          />
          <SimpleTextField
            name="Regular Expression"
            placeholder="Enter boundary regular expression"
            defaultValue={
              record
                ? record.boundaryRegExp !== ''
                  ? record.boundaryRegExp
                  : undefined
                : undefined
            }
            onInput={changeRegExp}
          />
          <SimpleTextField
            name="Periodicity"
            placeholder="Enter how often to crawl the site dd:hh:mm"
            defaultValue={
              record
                ? periodicityToString(
                    record.periodicityDay,
                    record.periodicityHour,
                    record.periodicityMinute
                  )
                : undefined
            }
            onInput={changePeriodicity}
          />
          <SimpleTextField
            name="Label"
            placeholder="Enter a label for the record"
            defaultValue={
              record
                ? record.label !== ''
                  ? record.label
                  : undefined
                : undefined
            }
            onInput={changeLabel}
          />
          <ActiveRadioButtons
            onInput={changeActive}
            defaultValue={record ? record.isActive : undefined}
          />
          <SimpleTextField
            name="Tags"
            placeholder="Enter list of tags separated by a comma and a space"
            defaultValue={record ? record.tags?.join(', ') : undefined}
            onInput={changeTags}
          />
          <Box>
            <Heading hidden={!err[0]}>Error message</Heading>
            <Text hidden={!err[0]}>{err[1]}</Text>
          </Box>
        </Flex>
        <Flex gap="3" mt="4" justify="end">
          <Button variant="soft" color="gray" onClick={close}>
            Cancel
          </Button>
          {/* add code to disable this button if not all inputs are set */}
          <Button onClick={sendData}>Save</Button>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  )
}

interface ModifyRecordButtonProps {
  recordId: number
}

function validData(
  url: string,
  regExp: string,
  periodicity: string | undefined,
  label: string
): Error {
  if (!url || !regExp || !periodicity || !label)
    return [true, 'All required fields must contain value']
  try {
    new URL(url)
  } catch {
    return [true, 'Invalid URL']
  }
  try {
    new RegExp(regExp)
  } catch {
    return [true, 'Invalid Regular Expression']
  }
  try {
    periodicityToNumber(periodicity)
  } catch {
    return [true, 'Invalid periodicity format']
  }
  return [false, '']
}

function periodicityToNumber(periodicity: string) {
  const parts = periodicity.split(':')
  if (
    !parts ||
    parts.length !== 3 ||
    parts.filter((x) => isNaN(Number(x))).length !== 0
  )
    throw 'something'
  return Number(parts[0]) * 24 * 60 + Number(parts[1]) * 60 + Number(parts[2])
}

export function ModifyRecordButton({ recordId }: ModifyRecordButtonProps) {
  const { records, setRecords } = useContext(RecordsContext)
  const record = records.find((r: WebsiteRecord) => {
    return r.id === recordId
  })!
  const [err, setErr] = useState<Error>([false, ''])
  const [open, setOpen] = useState(false)
  const [url, setUrl] = useState(record.url)
  const [regExp, setRegExp] = useState(record.boundaryRegExp)
  const [periodicity, setPeriodicity] = useState(
    periodicityToString(
      record.periodicityDay,
      record.periodicityHour,
      record.periodicityMinute
    )
  )
  const [label, setLabel] = useState(record.label)
  const [active, setActive] = useState(record.isActive)
  const [tags, setTags] = useState(record.tags)

  function changeUrl(event: FormEvent<HTMLInputElement>) {
    setUrl((event.target as HTMLInputElement).value)
  }

  function changeRegExp(event: FormEvent<HTMLInputElement>) {
    setRegExp((event.target as HTMLInputElement).value)
  }

  function changePeriodicity(event: FormEvent<HTMLInputElement>) {
    setPeriodicity((event.target as HTMLInputElement).value)
  }

  function changeLabel(event: FormEvent<HTMLInputElement>) {
    setLabel((event.target as HTMLInputElement).value)
  }

  function changeActive(event: FormEvent<HTMLInputElement>) {
    setActive((event.target as HTMLInputElement).value === '0')
  }

  function changeTags(event: FormEvent<HTMLInputElement>) {
    setTags((event.target as HTMLInputElement).value.split(', '))
  }

  async function sendData() {
    setErr(validData(url, regExp, periodicity, label))
    if (err[0]) return
    const success = await updateRecord(
      recordId,
      url,
      regExp,
      periodicityToNumber(periodicity!),
      label,
      active,
      tags,
      record
    )
    if (success !== null) {
      setOpen(false)
      const index = records.findIndex((r: WebsiteRecord) => {
        return r.id === recordId
      })
      setRecords([
        ...records.slice(0, index),
        success,
        ...records.slice(index + 1),
      ])
      setErr([false, ''])
      return
    }
    setErr([true, 'Failed to update record, error on server side'])
  }

  return (
    <RecordDialog
      err={err}
      open={open}
      setOpen={setOpen}
      changeUrl={changeUrl}
      changeActive={changeActive}
      changeLabel={changeLabel}
      changePeriodicity={changePeriodicity}
      changeRegExp={changeRegExp}
      changeTags={changeTags}
      record={record}
      dialogName="Edit Record"
      buttonName="Edit"
      sendData={sendData}
      close={() => {
        setErr([false, ''])
        setOpen(false)
      }}
    ></RecordDialog>
  )
}

interface SimpleTextFieldProps {
  name: string
  placeholder: string
  defaultValue?: string | number
  type?:
    | 'number'
    | 'url'
    | 'search'
    | 'time'
    | 'text'
    | 'hidden'
    | 'tel'
    | 'email'
    | 'date'
    | 'datetime-local'
    | 'month'
    | 'password'
    | 'week'
  onInput: (event: FormEvent<HTMLInputElement>) => void
}

function SimpleTextField({
  name,
  placeholder,
  defaultValue,
  type,
  onInput,
}: SimpleTextFieldProps) {
  return (
    <Text as="label" size="2" mb="1" weight="bold">
      {name}
      <TextField.Root
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        onInput={onInput}
      />
    </Text>
  )
}

interface ActiveRadioButtonsProps {
  onInput: (event: FormEvent<HTMLInputElement>) => void
  defaultValue?: boolean
}

function ActiveRadioButtons({
  onInput,
  defaultValue = true,
}: ActiveRadioButtonsProps) {
  return (
    <Text as="label" size="2" mb="1" weight="bold">
      Active
      <Flex align="start" direction="column" gap="1">
        <Flex asChild gap="2">
          <Text as="label" size="2">
            <Radio
              name="active"
              value="0"
              defaultChecked={defaultValue}
              onInput={onInput}
            />
            Active
          </Text>
        </Flex>

        <Flex asChild gap="2">
          <Text as="label" size="2">
            <Radio
              name="active"
              value="1"
              defaultChecked={!defaultValue}
              onInput={onInput}
            />
            Inactive
          </Text>
        </Flex>
      </Flex>
    </Text>
  )
}

interface AddRecordButtonProps {
  defaultUrl?: string
  addToSelection?: (id: number) => void
}

export function AddRecordButton({
  defaultUrl,
  addToSelection,
}: AddRecordButtonProps) {
  const { records, setRecords } = useContext(RecordsContext)
  const [err, setErr] = useState<Error>([false, ''])
  const [open, setOpen] = useState(false)
  const [url, setUrl] = useState(defaultUrl ? defaultUrl : '')
  const [regExp, setRegExp] = useState('')
  const [periodicity, setPeriodicity] = useState('')
  const [label, setLabel] = useState('')
  const [active, setActive] = useState(true)
  const [tags, setTags] = useState<string[]>([])

  function changeUrl(event: FormEvent<HTMLInputElement>) {
    setUrl((event.target as HTMLInputElement).value)
  }

  function changeRegExp(event: FormEvent<HTMLInputElement>) {
    setRegExp((event.target as HTMLInputElement).value)
  }

  function changePeriodicity(event: FormEvent<HTMLInputElement>) {
    setPeriodicity((event.target as HTMLInputElement).value)
  }

  function changeLabel(event: FormEvent<HTMLInputElement>) {
    setLabel((event.target as HTMLInputElement).value)
  }

  function changeActive(event: FormEvent<HTMLInputElement>) {
    setActive((event.target as HTMLInputElement).value === '0')
  }

  function changeTags(event: FormEvent<HTMLInputElement>) {
    setTags((event.target as HTMLInputElement).value.split(', '))
  }

  async function sendData() {
    setErr(validData(url, regExp, periodicity, label))

    if (err[0]) return
    const success = await addRecord(
      url!,
      regExp!,
      periodicityToNumber(periodicity),
      label!,
      active!,
      tags
    )
    if (success) {
      setOpen(false)
      if (records.length < PAGE_SIZE) {
        setRecords([...records, success])
      } else setRecords([...records])
      setErr([false, ''])
      addToSelection?.(success.id)
      return
    }
    setErr([true, 'Failed to create record, error on server side'])
  }

  return (
    <RecordDialog
      err={err}
      open={open}
      setOpen={setOpen}
      changeUrl={changeUrl}
      changeActive={changeActive}
      changeLabel={changeLabel}
      changePeriodicity={changePeriodicity}
      changeRegExp={changeRegExp}
      changeTags={changeTags}
      record={{
        url,
        label,
        tags,
        boundaryRegExp: regExp,
        id: 0,
        isActive: active,
        periodicityDay: -1,
        periodicityHour: -1,
        periodicityMinute: -1,
      }}
      dialogName="Add Record"
      buttonName="New record"
      sendData={sendData}
      close={() => {
        setErr([false, ''])
        setOpen(false)
      }}
    ></RecordDialog>
  )
}

export function ExecuteRecordButton({ recordId }: { recordId: number }) {
  async function executeOnClick() {
    console.log(recordId)
    const success = await executeRecord(recordId)
    if (!success) {
      console.log('Failed to execute record')
    }
  }
  return <Button onClick={executeOnClick}>Execute</Button>
}
