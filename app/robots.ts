import type { MetadataRoute } from "next"

import { absoluteUrl } from "@/lib/seo"

/**
 * /robots.txt. Set NEXT_PUBLIC_NO_INDEX=true on staging or preview deploys to
 * keep them out of search results; leave it unset on the live site.
 */
export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_NO_INDEX === "true") {
    return { rules: { userAgent: "*", disallow: "/" } }
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  }
}
