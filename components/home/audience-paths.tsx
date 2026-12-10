import Link from "next/link"
import { ArrowRight, ClipboardList, FileUp } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { commercialNav, estimateHref, residentialNav, type NavLink } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function AudiencePaths() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="How can we help?"
          title="One mechanical contractor for your home or your next project."
          description="Whether you're a homeowner with a cold house or a contractor with a set of plans, start here."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {/* Homeowners */}
        <Reveal delay={0.05} className="flex">
          <div className="flex flex-1 flex-col rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
            <h3 className="text-2xl font-bold">For your home</h3>
            <p className="mt-2 text-muted-foreground">
              Repairs, replacements and new installs, plus help with the rebate paperwork when you upgrade.
            </p>
            <ServiceList links={residentialNav.items} tone="light" />
            <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
              <Link href={estimateHref} className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 font-semibold")}>
                <ClipboardList /> Request a Free Estimate
              </Link>
              <Link
                href={residentialNav.href}
                className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "h-11 px-5 font-semibold")}
              >
                All home services <ArrowRight />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Businesses & contractors */}
        <Reveal delay={0.12} className="flex">
          <div className="relative flex flex-1 flex-col overflow-hidden rounded-2xl bg-ink p-6 text-ink-foreground shadow-sm sm:p-8">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-brand/25 blur-3xl"
            />
            <h3 className="relative text-2xl font-bold">For businesses &amp; contractors</h3>
            <p className="relative mt-2 text-ink-muted">
              Plumbing and HVAC for new construction, remodels and building additions, including design-build.
            </p>
            <ServiceList links={commercialNav.items} tone="dark" />
            <div className="relative mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
              <Link
                href={commercialNav.cta?.href ?? "/commercial/request-a-bid"}
                className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 font-semibold")}
              >
                <FileUp /> Request a Bid
              </Link>
              <Link
                href={commercialNav.href}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "lg" }),
                  "h-11 px-5 font-semibold text-ink-foreground hover:bg-white/10 hover:text-ink-foreground"
                )}
              >
                Commercial services <ArrowRight />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ServiceList({ links, tone }: { links: NavLink[]; tone: "light" | "dark" }) {
  return (
    <ul className="relative mt-6 grid gap-2 sm:grid-cols-2">
      {links.map((link) => (
        <li key={link.href + link.title}>
          <Link
            href={link.href}
            className={cn(
              "group flex items-center gap-3 rounded-lg p-2.5 font-medium transition-colors",
              tone === "light" ? "hover:bg-accent" : "hover:bg-white/10"
            )}
          >
            {link.icon && (
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-md transition-colors",
                  tone === "light"
                    ? "bg-brand-subtle text-brand group-hover:bg-brand group-hover:text-brand-foreground"
                    : "bg-white/10 text-brand-light group-hover:bg-brand group-hover:text-brand-foreground"
                )}
              >
                <link.icon className="size-[18px]" />
              </span>
            )}
            {link.title}
          </Link>
        </li>
      ))}
    </ul>
  )
}
