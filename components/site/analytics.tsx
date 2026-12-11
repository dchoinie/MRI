"use client"

import { useEffect } from "react"
import { GoogleAnalytics } from "@next/third-parties/google"

import { gaId, trackEvent } from "@/lib/analytics"

/**
 * Loads Google Analytics (only when NEXT_PUBLIC_GA_ID is set) and tracks
 * phone and directions clicks site-wide. One listener catches every tel: and
 * Google Maps link, including ones added later, so buttons need no changes.
 * Page views, including link navigations between pages, are tracked by GA
 * itself ("page changes based on browser history events", on by default).
 */
export function Analytics() {
  useEffect(() => {
    if (!gaId) return

    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]")
      if (!(link instanceof HTMLAnchorElement)) return

      const href = link.getAttribute("href") ?? ""
      const linkText = (link.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 100)
      const pagePath = window.location.pathname

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", {
          link_text: linkText,
          page_path: pagePath,
          // Same number as the office for now; tell emergency calls apart by page or wording.
          emergency: pagePath === "/emergency" || /emergency|24\/7/i.test(linkText),
        })
      } else if (/google\.[a-z.]+\/maps/.test(href)) {
        trackEvent("directions_click", { link_text: linkText, page_path: pagePath })
      }
    }

    // Capture phase, so the event is sent before the browser leaves for the dialer.
    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])

  return gaId ? <GoogleAnalytics gaId={gaId} /> : null
}
