import type { MetadataRoute } from "next"

import { sitemapEntries } from "@/lib/seo"

/** /sitemap.xml, built from the page list in lib/seo.ts. */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries()
}
