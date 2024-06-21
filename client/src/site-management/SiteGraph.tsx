import React, { useEffect, useState } from 'react'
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

// TODO: verify correctness
async function getNodes(recordIds: string[]): Promise<Node[]> {
  const query = {
    query: `Query { nodes (webPages: ${JSON.stringify(recordIds)}) { title, url, crawlTime, linkUrls, ownerId } }`,
    variables: { ids: recordIds },
  }
  const response = await fetch('./api/WebsiteRecords', {
    method: 'POST',
    body: JSON.stringify(query),
  })
  const data = await response.json()
  return data
}

function SiteGraph({ activeIds }: { activeIds: string[] }) {
  // TODO: load data into state (using GraphQL), send state into SiteGraphContent
  // register selection listener to SiteGraphContent, send output to node detail panel
  // save state of buttons, etc.
  const [graphData, setGraphData] = useState<Node[]>()
  const [websiteData, setWebsiteData] = useState<WebsiteRecord[]>()
  const [selection, setSelection] = useState<SiteNodeDatum>()
  const [liveMode, setLiveMode] = useState(false)
  const [domainView, setDomainView] = useState(false)

  const [updateTime, setUpdateTime] = useState(new Date())

  // set interval for load data
  useEffect(() => {
    const interval = setInterval(() => setUpdateTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  // load data (both at first and periodically, if updateTime changes)
  useEffect(() => {
    getAllRecords().then((rs) => setWebsiteData(rs))
    getNodes(activeIds).then((ns) => setGraphData(ns))
  }, [updateTime, activeIds])

  function selectNode(node: SiteNodeDatum) {
    setSelection(node)
  }

  if (!graphData || !websiteData) {
    return <>Loading data...</>
  }

  const rootUrls = new Set<string>(
    websiteData.map((w) => (domainView ? stripToDomain(w.url) : w.url))
  )

  return (
    <Flex direction="row" gap="3">
      <>
        <>
          <Switch onChange={() => setLiveMode(!liveMode)} /> Live Mode
          <button
            onClick={() => {
              getAllRecords().then((rs) => setWebsiteData(rs))
              getNodes(activeIds).then((ns) => setGraphData(ns))
            }}
          >
            Refresh
          </button>
        </>
        <>
          <Switch onChange={() => setDomainView(!domainView)} /> Domain View
        </>

        <hr />

        <SiteGraphSelection
          selection={selection}
          websiteRecords={websiteData}
        />
      </>
      <SiteGraphContent
        data={getD3Data(graphData, rootUrls, domainView)}
        onSelectNode={selectNode}
      />
    </Flex>
  )
}

export default SiteGraph
