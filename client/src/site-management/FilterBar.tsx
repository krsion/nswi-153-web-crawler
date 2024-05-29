import { Grid, TextField } from '@radix-ui/themes'
import { FormEvent, FormEventHandler, useContext } from 'react'
import { RecordsContext } from './SiteManagementContext'
import { WebsiteRecord } from '../services/website-records'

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

function FilterBar() {
  const { setUrlFilter, setLabelFilter, setTagFilter } =
    useContext(RecordsContext)

  function stringIncludes(str: string | undefined, input: HTMLInputElement) {
    if (input.value === '') return true
    if (str === undefined || str === null) return false
    return str.includes(input.value)
  }

  function changeUrlFilter(event: FormEvent<HTMLInputElement>) {
    setUrlFilter(() => (r: WebsiteRecord) => {
      return stringIncludes(r.url, event.target as HTMLInputElement)
    })
  }

  function changeLabelFilter(event: FormEvent<HTMLInputElement>) {
    setLabelFilter(() => (r: WebsiteRecord) => {
      return stringIncludes(r.label, event.target as HTMLInputElement)
    })
  }

  function changeTagFilter(event: FormEvent<HTMLInputElement>) {
    setTagFilter(() => (r: WebsiteRecord) => {
      if ((event.target as HTMLInputElement).value === '') return true
      if (r.tags === undefined || r.tags === null || r.tags.length === 0)
        return false
      console.log(r.tags)
      let accumulator = true
      for (const tag of r.tags)
        accumulator &&= stringIncludes(
          tag.name,
          event.target as HTMLInputElement
        )
      return accumulator
    })
  }

  return (
    <Grid columns={'3'} rows={'1'} width={'auto'}>
      <FilterLabel
        changeFilter={changeUrlFilter}
        placeholder={'Filter URL'}
        id={'filterUrl'}
      />
      <FilterLabel
        changeFilter={changeLabelFilter}
        placeholder={'Filter Label'}
        id={'filterLabel'}
      />
      <FilterLabel
        changeFilter={changeTagFilter}
        placeholder={'Filter Tag'}
        id={'filterTag'}
      />
    </Grid>
  )
}

export default FilterBar
