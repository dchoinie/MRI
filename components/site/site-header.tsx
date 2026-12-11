import Link from "next/link"
import { Clock, MapPin, Phone, Siren } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { DesktopNav } from "@/components/site/desktop-nav"
import { Logo } from "@/components/site/logo"
import { MobileNav } from "@/components/site/mobile-nav"
import { company, emergencyHref, estimateHref } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  return (
    <>
      {/* Utility bar: emergency line + hours. Scrolls away; the main bar stays. */}
      <div className="bg-ink text-ink-foreground">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-4 px-4 text-sm sm:px-6 lg:px-8">
          <p className="flex items-center gap-2">
            <Siren className="size-4 shrink-0 text-brand-light" />
            <Link href={emergencyHref} className="font-medium hover:text-brand-light">
              24/7 Emergency Service
            </Link>
            <span className="text-ink-muted" aria-hidden>·</span>
            <a
              href={company.emergencyPhoneHref}
              className="font-semibold hover:text-brand-light"
            >
              {company.emergencyPhone}
            </a>
          </p>
          <div className="hidden items-center gap-5 text-ink-muted md:flex">
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5" /> {company.hours}
            </span>
            <a
              href={company.mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-ink-foreground"
            >
              <MapPin className="size-3.5" /> {company.address.street}, {company.address.city}, {company.address.state}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <header style={{ viewTransitionName: "site-header" }} className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/85">
        <div className="mx-auto flex h-18 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label={`${company.name} home`} className="shrink-0">
            <Logo preload className="h-12 lg:h-13" />
          </Link>

          <div className="flex flex-1 justify-center">
            <DesktopNav />
          </div>

          <div className="flex items-center gap-2">
            <a
              href={company.phoneHref}
              className="hidden items-center gap-2 rounded-md px-3 py-2 font-heading text-[0.95rem] font-bold text-foreground hover:text-brand xl:flex"
            >
              <Phone className="size-4 text-brand" />
              {company.phone}
            </a>
            <Link
              href={estimateHref}
              className={cn(
                buttonVariants({ size: "lg" }),
                "hidden h-11 px-5 text-[0.95rem] font-semibold sm:inline-flex"
              )}
            >
              Request an Estimate
            </Link>
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  )
}
