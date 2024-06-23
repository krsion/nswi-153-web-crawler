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
    // TODO: implement New Website Record button
    return (
      <>
        <>{selection.url}</>
        <button>New Website Record</button>
      </>
    )
  }

  // crawled
  // TODO: implement New Execution button
  const displayedRecords = websiteRecords
    .filter((r) => selection.recordIds.has(r.id))
    .map((r) => (
      <li key={r.id}>
        Record {r.id} <button>New Execution</button>
      </li>
    ))

  return (
    <div>
      <h4>{selection.url}</h4>
      <p>
        <em>Last crawled at {selection.crawlTime!.toString()}</em>
      </p>
      <p>Records:</p>
      <ul>{displayedRecords}</ul>
    </div>
  )
}

export default SiteGraphSelection
