import { SimulationNodeDatum, SimulationLinkDatum } from 'd3'

export interface Node {
  title: string
  url: string
  crawlTime: Date
  linkUrls: string[]
  ownerId: number
}

export enum NodeType {
  root,
  crawled,
  uncrawled,
}

export interface SiteNodeDatum extends SimulationNodeDatum {
  url: string
  crawlTime: Date | null
  recordIds: Set<number>
  group: NodeType // root, crawled, uncrawled (determines color)
}

export function stripToDomain(url: string) {
  return new URL(url).hostname
}

export function getD3Data(
  nodeData: Node[],
  websiteRecordUrls: Set<string>,
  domainView: boolean
) {
  const nodesByUrl = new Map<string, SiteNodeDatum>()
  const linksByUrl = new Map<string, Set<string>>()

  function formatUrl(url: string) {
    return domainView ? stripToDomain(url) : url
  }

  function addLink(src: string, dst: string) {
    let dstSet = linksByUrl.get(src)
    if (!dstSet) {
      dstSet = new Set()
      linksByUrl.set(src, dstSet)
    }
    dstSet.add(dst)
  }

  function addNode(
    url: string,
    crawlTime: Date | null = null,
    ownerId: number | null = null,
    isRoot: boolean = false
  ) {
    let record = nodesByUrl.get(url)

    if (record == undefined) {
      const recordIds = new Set()
      if (ownerId != null) recordIds.add
      record = {
        url,
        crawlTime,
        recordIds: new Set(),
        group: NodeType.uncrawled,
      }
      nodesByUrl.set(url, record)
    }

    if (ownerId != null) record.recordIds.add(ownerId)

    if (
      record.crawlTime == null ||
      (crawlTime != null && record.crawlTime < crawlTime)
    ) {
      record.crawlTime = crawlTime
    }

    if (ownerId != null) record.recordIds.add(ownerId)

    const group =
      crawlTime != null
        ? isRoot
          ? NodeType.root
          : NodeType.crawled
        : NodeType.uncrawled
    record.group = Math.min(record.group, group)
  }

  for (const node of nodeData) {
    const nodeUrl = formatUrl(node.url)

    addNode(
      nodeUrl,
      node.crawlTime,
      node.ownerId,
      websiteRecordUrls.has(nodeUrl)
    )

    for (const url of node.linkUrls) {
      const dstUrl = formatUrl(url)
      addNode(dstUrl)
      addLink(nodeUrl, dstUrl)
    }
  }

  const nodes: SiteNodeDatum[] = [...nodesByUrl.values()]
  const links: SimulationLinkDatum<SiteNodeDatum>[] = []
  for (const entry of linksByUrl.entries()) {
    const source = entry[0]
    for (const target of entry[1]) links.push({ source, target })
  }

  return { nodes, links }
}
