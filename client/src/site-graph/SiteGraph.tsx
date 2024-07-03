import { useContext, useEffect, useState, useMemo } from 'react'
import { Flex, Switch } from '@radix-ui/themes'
import { WebsiteRecord, getAllRecords } from '../services/website-records'
import {
  Node,
  SiteNodeDatum,
  getD3Data,
  stripToDomain,
} from '../services/site-graph'
import SiteGraphContent from './SiteGraphContent'
import SiteGraphSelection from './SiteGraphSelection'
import { SiteGraphContext } from '../context/SiteGraphContext'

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

function SiteGraph() {
  // TODO: get active IDs from the WebsiteRecordsTable selection (context or props or...)
  // this will require adding some buttons to the website record table rows
  const selectionContext = useContext(SiteGraphContext).activeIds
  const activeIds = useMemo(() => {
    return [...selectionContext]
  }, [selectionContext])

  const [graphData, setGraphData] = useState<Node[]>()
  const [websiteData, setWebsiteData] = useState<WebsiteRecord[]>()
  const [selection, setSelection] = useState<SiteNodeDatum>()
  const [liveMode, setLiveMode] = useState(false)
  const [updateTime, setUpdateTime] = useState(Date.now())
  const [domainView, setDomainView] = useState(false)

  /* TODO: implement live mode
  const [updateTime, setUpdateTime] = useState(Date.now())

  // set interval for load data
  useEffect(() => {
    const interval = setInterval(() => setUpdateTime(Date.now()), 10000)
    return () => clearInterval(interval)
  }, [])
  */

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

  function selectNode(node: SiteNodeDatum) {
    setSelection(node)
  }

  if (!graphData || !websiteData) {
    return <>Loading data...</>
  }

  const rootUrls = new Set<string>(
    websiteData.map((w) => (domainView ? stripToDomain(w.url) : w.url))
  )

  // TODO: in general, prettify this data (border lines, spacing, colors, ...)
  // TODO: figure out how to prevent rerendering of the graph when a node is
  // clicked or the data is only slightly changed
  return (
    <Flex direction="row" gap="3">
      <Flex direction="column" gap="1" justify="between">
        <span>
          <Switch onClick={() => setLiveMode(!liveMode)} /> Live Mode
          <button
            onClick={() => {
              getAllRecords().then((rs) => setWebsiteData(rs))
              getNodes(activeIds).then((ns) => setGraphData(ns))
            }}
          >
            Refresh
          </button>
        </span>
        <span>
          <Switch onClick={() => setDomainView(!domainView)} /> Domain View
        </span>

        <hr />

        <SiteGraphSelection
          selection={selection}
          websiteRecords={websiteData}
        />
      </Flex>
      <SiteGraphContent
        data={getD3Data(graphData, rootUrls, domainView)}
        onSelectNode={selectNode}
      />
    </Flex>
  )
}

export default SiteGraph
