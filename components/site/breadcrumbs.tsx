import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { JsonLd } from "@/components/site/json-ld"
import { breadcrumbJsonLd } from "@/lib/seo"
import { cn } from "@/lib/utils"

/**
 * Breadcrumb trail for inner pages, plus matching BreadcrumbList structured data
 * so search results can show the trail. Layout and styling are up to each page.
 */
export function Breadcrumbs({
  crumbs,
  current,
  tone = "light",
  className,
}: {
  crumbs: { title: string; href: string }[]
  current: string
  tone?: "light" | "dark"
  className?: string
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <JsonLd data={breadcrumbJsonLd(crumbs, current)} />
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5 text-sm",
          tone === "light" ? "text-muted-foreground" : "text-ink-muted"
        )}
      >
        {crumbs.map((crumb) => (
          <li key={crumb.href} className="flex items-center gap-1.5">
            <Link
              href={crumb.href}
              className={tone === "light" ? "hover:text-foreground" : "hover:text-ink-foreground"}
            >
              {crumb.title}
            </Link>
            <ChevronRight className="size-3.5" />
          </li>
        ))}
        <li
          aria-current="page"
          className={cn("font-medium", tone === "light" ? "text-foreground" : "text-ink-foreground")}
        >
          {current}
        </li>
      </ol>
    </nav>
  )
}
