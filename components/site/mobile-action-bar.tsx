import Link from "next/link"
import { ClipboardList, Phone } from "lucide-react"

import { company, estimateHref } from "@/lib/site-config"

/** Fixed Call / Estimate bar on small screens. The layout pads the page bottom to match (pb-16). */
export function MobileActionBar() {
  return (
    <div style={{ viewTransitionName: "mobile-action-bar" }} className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-2 border-t border-ink-border bg-ink text-ink-foreground shadow-[0_-4px_16px_rgb(0_0_0/0.15)] lg:hidden">
      <a
        href={company.phoneHref}
        className="flex items-center justify-center gap-2 font-semibold active:bg-white/10"
      >
        <Phone className="size-5 text-brand-light" />
        Call Now
      </a>
      <Link
        href={estimateHref}
        className="flex items-center justify-center gap-2 bg-brand font-semibold text-brand-foreground active:bg-brand-hover"
      >
        <ClipboardList className="size-5" />
        Free Estimate
      </Link>
    </div>
  )
}
