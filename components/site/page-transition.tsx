import { ViewTransition } from "react"

/**
 * Wraps a page's content so navigating between pages crossfades it, using
 * React's <ViewTransition> and the browser's View Transitions API. The site
 * header and mobile action bar stay still; see the view-transition rules in
 * globals.css. Use it in each page.tsx, not a layout: layouts stay mounted
 * across navigations, so enter/exit would never fire there.
 *
 * Only link clicks animate. Back/forward and browsers without view transition
 * support swap pages instantly, as before. Same-page updates (form submits,
 * the projects filter) don't animate, thanks to default="none".
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  )
}
