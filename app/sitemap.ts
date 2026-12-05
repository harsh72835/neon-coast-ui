import type { MetadataRoute } from "next"

import { docsPages } from "@/lib/docs"
import { siteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl() }, { url: `${siteUrl()}/themes` }, ...docsPages.map((p) => ({ url: `${siteUrl()}${p.href}` }))]
}
