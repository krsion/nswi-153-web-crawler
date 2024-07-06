import { SiteNodeDatum } from '../services/site-graph'
import { WebsiteRecord } from '../services/website-records'
import {
  AddRecordButton,
  ExecuteRecordButton,
} from '../site-management/RecordButtons'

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
        <a
          target="_blank"
          href={
            selection.url.startsWith('https://')
              ? selection.url
              : 'https://' + selection.url
          }
        >
          {selection.url}
        </a>
        <AddRecordButton defaultUrl={selection.url} />
      </>
    )
  }

  // crawled
  // TODO: implement New Execution button
  const displayedRecords = websiteRecords
    .filter((r) => selection.recordIds.has(r.id))
    .map((r) => (
      <li key={r.id}>
        Record {r.id} <ExecuteRecordButton recordId={r.id} />
      </li>
    ))

  return (
    <div>
      <a target="_blank" href={selection.url}>
        {selection.url}
      </a>
      <p>
        <em>Last crawled at {selection.crawlTime!.toString()}</em>
      </p>
      <p>Records:</p>
      <ul>{displayedRecords}</ul>
    </div>
  )
}

export default SiteGraphSelection
