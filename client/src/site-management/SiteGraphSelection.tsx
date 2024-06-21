import { SiteNodeDatum } from '../services/site-graph'
import { WebsiteRecord } from '../services/website-records'

function SiteGraphSelection({
  selection,
  websiteRecords,
}: {
  selection: SiteNodeDatum | undefined
  websiteRecords: WebsiteRecord[]
}) {
  // not selected
  if (!selection) {
    return <>Nothing selected.</>
  }

  // not crawled
  if (selection.group == 0) {
    return (
      <>
        <>{selection.url}</>
        <button>New Website Record</button>
      </>
    )
  }

  // crawled
  const displayedRecords = websiteRecords
    .filter((r) => selection.recordIds.has(r.id))
    .map((r) => (
      <li>
        Record {r.id} <button>New Execution</button>
      </li>
    ))

  return (
    <>
      <>{selection.url}</>
      <>Last crawled at {selection.crawlTime}</>
      <ul>{displayedRecords}</ul>
    </>
  )
}

export default SiteGraphSelection
