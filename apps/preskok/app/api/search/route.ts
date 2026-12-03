import { cacheLife } from "next/cache"
import { createFromSource } from "fumadocs-core/search/server"

import { source } from "@/lib/source"

const searchServer = createFromSource(source)

// The docs search dialog downloads this index once and searches in the
// browser, so typing never waits on a server round trip. "use cache" lets the
// route prerender even though the search library reads Date.now() while
// building the index.
async function getSearchIndex() {
  "use cache"
  cacheLife("max")

  return searchServer.export()
}

export async function GET() {
  return Response.json(await getSearchIndex())
}
