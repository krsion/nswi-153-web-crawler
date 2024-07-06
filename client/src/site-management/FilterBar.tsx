import { Button, TextField, Text, Popover, Box, Flex } from '@radix-ui/themes'
import { FormEvent, FormEventHandler, useContext, useState } from 'react'
import { RecordsContext } from '../context/SiteManagementContext'
import { FilterType } from '../services/website-records'

interface FilterLabelProps {
  changeFilter: FormEventHandler<HTMLInputElement>
  placeholder: string
  id: string
}

function FilterLabel({ changeFilter, placeholder, id }: FilterLabelProps) {
  return (
    <TextField.Root
      id={id}
      onInput={changeFilter}
      placeholder={placeholder}
    ></TextField.Root>
  )
}

interface FilterButtonProps {
  type: FilterType
  children: React.ReactNode
  setErr: (v: [boolean, string]) => void
}

function FilterButton({ type, children, setErr }: FilterButtonProps) {
  const { setFilterType, filter, filterType } = useContext(RecordsContext)

  function onClick() {
    if (type == FilterType.Url && filter) {
      try {
        new URL(filter)
      } catch (TypeError) {
        setErr([true, 'Enter valid URL'])
        setFilterType(undefined)
        return
      }
    }
    if (filterType == type || !filter) return
    setFilterType(type)
    setErr([false, ''])
  }
  return (
    <Button onClick={onClick} mx="15px">
      {children}
    </Button>
  )
}

function FilterBar() {
  const { setFilter, setFilterType } = useContext(RecordsContext)
  const [err, setErr] = useState<[boolean, string]>([false, ''])

  function changeFilter(event: FormEvent<HTMLInputElement>) {
    if ((event.target as HTMLInputElement).value === '') {
      setFilter(undefined)
      setFilterType(undefined)
      setErr([false, ''])
    } else {
      setFilter((event.target as HTMLInputElement).value)
    }
  }

  return (
    <Flex mx="auto" direction="column" width="300px">
      <FilterLabel
        id={'filter'}
        changeFilter={changeFilter}
        placeholder={'Filter value'}
      />
      <Box>
        <FilterButton type={FilterType.Label} setErr={setErr}>
          By label
        </FilterButton>
        <FilterButton type={FilterType.Url} setErr={setErr}>
          By URL
        </FilterButton>
        <FilterButton type={FilterType.Tag} setErr={setErr}>
          By tag
        </FilterButton>
      </Box>
      <Popover.Root open={err[0]}>
        <Popover.Trigger>
          <Box top="795px" left="580px" position="absolute"></Box>
        </Popover.Trigger>
        <Popover.Content size="1">
          <Text>{err[1]}</Text>
        </Popover.Content>
      </Popover.Root>
    </Flex>
  )
}

export default FilterBar
