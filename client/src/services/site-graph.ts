import { SimulationNodeDatum, SimulationLinkDatum } from 'd3'

export interface Node {
  title: string
  url: string
  crawlTime: Date
  linkUrls: string[]
  ownerId: number
}

export interface SiteNodeDatum extends SimulationNodeDatum {
  url: string
  crawlTime: Date | null
  recordIds: Set<number>
  group: number // root, crawled, uncrawled (determines color)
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

  function addLink(src, dst) {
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
      record = { url, crawlTime, recordIds: new Set(), group: 0 }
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

    const group = crawlTime != null ? (isRoot ? 2 : 1) : 0
    record.group = Math.max(record.group, group)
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

/*
class NodeSet {
  nodesByRootId: Map<number, Node[]> = new Map()
  domainView: boolean = false

  stripToDomain(url: string) {
    return new URL(url).hostname
  }

  formatUrl(url: string) {
    return this.domainView ? this.stripToDomain(url) : url
  }

  update(rootId: number, nodes: Node[] = []) {
    if (nodes.length > 0) {
      this.nodesByRootId.set(rootId, nodes)
    } else {
      this.nodesByRootId.delete(rootId)
    }
  }

  getD3Data() {
    const nodesByUrl = new Map<string, SiteNodeDatum>()
    const linksByUrl = new Map<string, Set<string>>()

    function addLink(src, dst) {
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
        record = { url, crawlTime, recordIds: new Set(), group: 0 }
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

      const group = crawlTime != null ? (isRoot ? 2 : 1) : 0
      record.group = Math.max(record.group, group)
    }

    for (const nodes of this.nodesByRootId.values()) {
      for (const node of nodes) {
        const nodeUrl = this.formatUrl(node.url)

        addNode(nodeUrl, node.crawlTime, node.ownerId, TODO)
        for (const dstUrl of node.linkUrls) {
          addNode(dstUrl)
          addLink(nodeUrl, this.formatUrl(dstUrl))
        }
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
}
*/
