import { Button, Grid, TextField } from '@radix-ui/themes'
import { FormEvent, FormEventHandler, useContext } from 'react'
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
}

function FilterButton({ type, children }: FilterButtonProps) {
  const { setFilterType, filter, filterType } = useContext(RecordsContext)

  function onClick() {
    if (type == FilterType.Url && filter) {
      try {
        new URL(filter)
      } catch (TypeError) {
        console.log('TO DO UI: accepts only valid urls')
        return
      }
    }
    if (filterType == type) return
    setFilterType(type)
  }
  return <Button onClick={onClick}>{children}</Button>
}

function FilterBar() {
  const { setFilter, setFilterType } = useContext(RecordsContext)

  function changeFilter(event: FormEvent<HTMLInputElement>) {
    if ((event.target as HTMLInputElement).value === '') {
      setFilter(undefined)
      setFilterType(undefined)
    } else {
      setFilter((event.target as HTMLInputElement).value)
    }
  }

  return (
    <Grid columns={'4'} rows={'1'} width={'auto'}>
      <FilterLabel
        changeFilter={changeFilter}
        placeholder={'Filter value'}
        id={'filterUrl'}
      />
      <FilterButton type={FilterType.Label}>By label</FilterButton>
      <FilterButton type={FilterType.Url}>By URL</FilterButton>
      <FilterButton type={FilterType.Tag}>By tag</FilterButton>
    </Grid>
  )
}

export default FilterBar
