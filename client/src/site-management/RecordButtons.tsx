import { Button, Dialog, Flex, Radio, Text, TextField } from '@radix-ui/themes'
import { FormEvent, useContext, useState } from 'react'
import { RecordsContext } from './SiteManagementContext'
import {
  addRecord,
  deleteRecord,
  periodicityToString,
  updateRecord,
  WebsiteRecord,
} from '../services/website-records'

interface DeleteRecordButtonProps {
  recordId: number
}

export function DeleteRecordButton({ recordId }: DeleteRecordButtonProps) {
  const { records, setRecords } = useContext(RecordsContext)

  async function deleteOnClick() {
    const success = await deleteRecord(recordId)
    if (success) setRecords(records.filter((r) => r.id !== recordId))
  }

  return <Button onClick={deleteOnClick}>Delete</Button>
}

interface ModifyRecordButtonProps {
  recordId: number
}

export function ModifyRecordButton({ recordId }: ModifyRecordButtonProps) {
  const { records, setRecords } = useContext(RecordsContext)
  const record = records.find((r: WebsiteRecord) => {
    return r.id === recordId
  })!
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
  const [active, setActive] = useState(record.active)
  const [tags, setTags] = useState(record.tags?.map((tag) => tag.name!))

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

  function validData() {
    if (
      url == undefined ||
      regExp == undefined ||
      periodicity == undefined ||
      label == undefined
    )
      return false
    return true
  }

  function periodicityToNumber() {
    const parts = periodicity?.split(':')
    if (parts == undefined) return 0
    return Number(parts[0]) * 24 * 60 + Number(parts[1]) * 60 + Number(parts[2])
  }

  async function sendData() {
    if (!validData()) {
      console.log('TO DO - some error message')
      return
    }
    const success = await updateRecord(
      recordId,
      url!,
      regExp!,
      periodicityToNumber(),
      label!,
      active!,
      tags
    )
    if (success !== null) {
      setOpen(false)
      setRecords([
        ...records.filter((r: WebsiteRecord) => {
          return r.id !== recordId
        }),
        success,
      ])
      return
    }
    console.log('TO DO - error failed to update record')
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger>
        <Button>Edit record</Button>
      </Dialog.Trigger>
      <Dialog.Content maxWidth="450px">
        <Dialog.Title>Edit record</Dialog.Title>
        <Flex direction="column" gap="3">
          <SimpleTextField
            name="Website URL"
            placeholder="Enter website URL"
            defaultValue={record.url}
            type="url"
            onInput={changeUrl}
          />
          <SimpleTextField
            name="Regular Expression"
            placeholder="Enter boundary regular expression"
            defaultValue={record.boundaryRegExp}
            onInput={changeRegExp}
          />
          <SimpleTextField
            name="Periodicity"
            placeholder="Enter how often to crawl the site dd:hh:mm"
            defaultValue={periodicityToString(
              record.periodicityDay,
              record.periodicityHour,
              record.periodicityMinute
            )}
            onInput={changePeriodicity}
          />
          <SimpleTextField
            name="Label"
            placeholder="Enter a label for the record"
            defaultValue={record.label}
            onInput={changeLabel}
          />
          <ActiveRadioButtons
            onInput={changeActive}
            defaultValue={record.active}
          />
          <SimpleTextField
            name="Tags"
            placeholder="Enter list of tags separated by a comma and a space"
            defaultValue={record.tags?.map((tag) => tag.name!).join(', ')}
            onInput={changeTags}
          />
        </Flex>
        <Flex gap="3" mt="4" justify="end">
          <Dialog.Close>
            <Button variant="soft" color="gray">
              Cancel
            </Button>
          </Dialog.Close>
          {/* add code to disable this button if not all inputs are set */}
          <Button onClick={sendData}>Save</Button>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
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
    | undefined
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
    <label>
      <Text as="div" size="2" mb="1" weight="bold">
        {name}
      </Text>
      <TextField.Root
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        onInput={onInput}
      />
    </label>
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
    <label>
      <Text as="div" size="2" mb="1" weight="bold">
        Active
      </Text>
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
    </label>
  )
}

export function AddRecordButton() {
  const { records, setRecords } = useContext(RecordsContext)
  const [open, setOpen] = useState(false)
  const [url, setUrl] = useState<string>()
  const [regExp, setRegExp] = useState<string>()
  const [periodicity, setPeriodicity] = useState<string>()
  const [label, setLabel] = useState<string>()
  const [active, setActive] = useState(true)
  const [tags, setTags] = useState<string[]>()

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

  function validData() {
    if (
      url == undefined ||
      regExp == undefined ||
      periodicity == undefined ||
      label == undefined
    )
      return false
    return true
  }

  function periodicityToNumber() {
    const parts = periodicity?.split(':')
    if (parts == undefined) return 0
    console.log(
      Number(parts[0]) * 24 * 60 + Number(parts[1]) * 60 + Number(parts[2])
    )

    return Number(parts[0]) * 24 * 60 + Number(parts[1]) * 60 + Number(parts[2])
  }

  async function sendData() {
    if (!validData()) {
      console.log('TO DO - some error message')
      return
    }
    const success = await addRecord(
      url!,
      regExp!,
      periodicityToNumber(),
      label!,
      active!,
      tags
    )
    if (success !== null) {
      setOpen(false)
      setRecords([...records, success])
      return
    }
    console.log('TO DO - error failed to create record')
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger>
        <Button>Add record</Button>
      </Dialog.Trigger>
      <Dialog.Content maxWidth="450px">
        <Dialog.Title>Add record</Dialog.Title>
        <Flex direction="column" gap="3">
          <SimpleTextField
            name="Website URL"
            placeholder="Enter website URL"
            type="url"
            onInput={changeUrl}
          />
          <SimpleTextField
            name="Regular Expression"
            placeholder="Enter boundary regular expression"
            onInput={changeRegExp}
          />
          <SimpleTextField
            name="Periodicity"
            placeholder="Enter how often to crawl the site dd:hh:mm"
            onInput={changePeriodicity}
          />
          <SimpleTextField
            name="Label"
            placeholder="Enter a label for the record"
            onInput={changeLabel}
          />
          <ActiveRadioButtons onInput={changeActive} />
          <SimpleTextField
            name="Tags"
            placeholder="Enter list of tags separated by a comma and a space"
            onInput={changeTags}
          />
        </Flex>
        <Flex gap="3" mt="4" justify="end">
          <Dialog.Close>
            <Button variant="soft" color="gray">
              Cancel
            </Button>
          </Dialog.Close>
          {/* add code to disable this button if not all inputs are set */}
          <Button onClick={sendData}>Save</Button>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  )
}
