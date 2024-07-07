import { useContext } from 'react'
import { NodeType, SiteNodeDatum } from '../services/site-graph'
import { WebsiteRecord } from '../services/website-records'
import {
  AddRecordButton,
  ExecuteRecordButton,
} from '../site-management/RecordButtons'
import { Box, Em, Flex, Link, Text } from '@radix-ui/themes'
import { SiteGraphContext } from '../context/SiteGraphContext'

function SiteGraphSelection({
  selection,
  websiteRecords,
  setLiveMode,
}: {
  selection: SiteNodeDatum | undefined
  websiteRecords: WebsiteRecord[]
  setLiveMode: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const { setActiveIds } = useContext(SiteGraphContext)
  // not selected
  if (!selection) {
    return (
      <Box width="250px">
        <Text as="p">Nothing selected.</Text>
      </Box>
    )
  }

  // not crawled
  if (selection.group == NodeType.uncrawled) {
    return (
      <Flex direction="column" gap="9" width="250px">
        <Link
          target="_blank"
          href={
            selection.url.startsWith('https://')
              ? selection.url
              : 'https://' + selection.url
          }
          wrap="pretty"
        >
          {selection.url}
        </Link>
        <AddRecordButton
          defaultUrl={selection.url}
          addToSelection={(id: number) => {
            setActiveIds((ids) => new Set([...ids, id]))
            setLiveMode((mode) => !mode)
          }}
        />
      </Flex>
    )
  }

  // crawled
  const displayedRecords = websiteRecords
    .filter((r) => selection.recordIds.has(r.id))
    .map((r) => (
      <li
        key={r.id}
        style={{ listStyle: 'none', textAlign: 'left', margin: '5px 0' }}
      >
        <Flex direction="row" gap="9">
          <Text as="p" wrap="pretty">
            {r.label}
          </Text>
          <Box ml="auto">
            <ExecuteRecordButton recordId={r.id} />
          </Box>
        </Flex>
      </li>
    ))

  return (
    <Flex direction="column" gap="5" width="250px">
      <Link target="_blank" href={selection.url} wrap="pretty">
        {selection.url}
      </Link>
      <Text as="p">
        <Em>Last crawled at {selection.crawlTime?.toString()}</Em>
      </Text>
      <Box>
        <Text as="p" align="left" ml="10px">
          Records:
        </Text>
        <ul style={{ padding: 0, margin: '0px 0px 0px 15px' }}>
          {displayedRecords}
        </ul>
      </Box>
    </Flex>
  )
}

export default SiteGraphSelection
