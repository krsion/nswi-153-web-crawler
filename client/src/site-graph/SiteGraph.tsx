import { useContext, useEffect, useState, useMemo } from 'react'
import { Flex, Switch, Text, Button, Box } from '@radix-ui/themes'
import { WebsiteRecord, getAllRecords } from '../services/website-records'
import { Node, getD3Data, stripToDomain } from '../services/site-graph'
import SiteGraphContent from './SiteGraphContent'
import SiteGraphSelection from './SiteGraphSelection'
import { SiteGraphContext } from '../context/SiteGraphContext'
import { schemeCategory10 } from 'd3'

async function getNodes(recordIds: number[]): Promise<Node[]> {
  const strRecordIds = JSON.stringify(recordIds.map((r) => r.toString()))
  const query = {
    query: `query { nodes (webPages: ${strRecordIds}) { title, url, crawlTime, linkUrls, ownerId } }`,
  }
  const response = await fetch('./api/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(query),
  })
  if (!response.ok) return []
  const result = await response.json()
  console.log(result.data.nodes)
  return result.data.nodes
}

function ColorLegend() {
  return (
    <Flex direction="column" gap="2" align="start">
      <Flex justify="center" direction="row">
        <Box
          my="auto"
          as="span"
          width="15px"
          height="15px"
          style={{ background: schemeCategory10[0] }}
        />
        <Text ml="5px"> - root node</Text>
      </Flex>
      <Flex justify="center" direction="row">
        <Box
          my="auto"
          as="span"
          width="15px"
          height="15px"
          style={{ background: schemeCategory10[1] }}
        />
        <Text ml="5px"> - crawled node</Text>
      </Flex>
      <Flex justify="center" direction="row">
        <Box
          my="auto"
          as="span"
          width="15px"
          height="15px"
          style={{ background: schemeCategory10[2] }}
        />
        <Text ml="5px"> - uncrawled node</Text>
      </Flex>
    </Flex>
  )
}

function SiteGraph() {
  // TODO: get active IDs from the WebsiteRecordsTable selection (context or props or...)
  // this will require adding some buttons to the website record table rows
  const selectionContext = useContext(SiteGraphContext).activeIds
  const activeIds = useMemo(() => {
    return [...selectionContext]
  }, [selectionContext])

  const [graphData, setGraphData] = useState<Node[]>()
  const [websiteData, setWebsiteData] = useState<WebsiteRecord[]>()
  const [selection, setSelection] = useState<number>()
  const [liveMode, setLiveMode] = useState(false)
  const [updateTime, setUpdateTime] = useState(Date.now())
  const [domainView, setDomainView] = useState(false)

  const rootUrls = useMemo(
    () =>
      new Set<string>(
        websiteData?.map((w) => (domainView ? stripToDomain(w.url) : w.url)) ??
          []
      ),
    [websiteData, domainView]
  )
  const data = useMemo(
    () => getD3Data(graphData ?? [], rootUrls, domainView),
    [graphData, domainView, rootUrls]
  )

  // load data (both at first and periodically, if updateTime changes)
  useEffect(() => {
    getAllRecords().then((rs) => setWebsiteData(rs))
    getNodes(activeIds).then((ns) => setGraphData(ns))
    console.log('update')
  }, [activeIds, updateTime]) // updateTime, activeIds

  useEffect(() => {
    if (liveMode) {
      const interval = setInterval(() => {
        setUpdateTime(Date.now())
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [liveMode])

  if (!graphData || !websiteData) {
    return <Text as="p">Loading data...</Text>
  }

  // TODO: in general, prettify this data (border lines, spacing, colors, ...)
  // TODO: figure out how to prevent rerendering of the graph when a node is
  // clicked or the data is only slightly changed
  return (
    <>
      <Flex direction="row" gap="3" mx="15px">
        <Flex direction="column" align="start" gap="2">
          <Flex direction="column" gap="2" height="200px" mt="100px">
            <Flex gap="2">
              <Switch onClick={() => setLiveMode(!liveMode)} />
              <Text as="span" size="2">
                Live Mode
              </Text>
            </Flex>

            <Flex gap="2">
              <Switch onClick={() => setDomainView(!domainView)} />
              <Text as="span" size="2">
                Domain View
              </Text>
            </Flex>
            <Button
              mx="auto"
              onClick={() => {
                getAllRecords().then((rs) => setWebsiteData(rs))
                getNodes(activeIds).then((ns) => setGraphData(ns))
              }}
            >
              Refresh
            </Button>
            <ColorLegend />
          </Flex>
          <SiteGraphSelection
            selection={data?.nodes[selection ?? 0]}
            websiteRecords={websiteData ?? []}
            setLiveMode={setLiveMode}
          />
        </Flex>
        <SiteGraphContent
          data={data}
          onSelectNode={(node: any) => {
            setSelection(node.index)
          }}
        />
      </Flex>
    </>
  )
}

export default SiteGraph
