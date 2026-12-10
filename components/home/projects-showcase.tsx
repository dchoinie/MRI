import Link from "next/link"
import { ArrowRight, Building2, Church, GraduationCap, HeartPulse, Hotel, ShoppingBag, UtensilsCrossed } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { featuredClients, projectSectors } from "@/lib/projects"
import { company } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const sectorIcons: Record<string, typeof Building2> = {
  schools: GraduationCap,
  "health-care": HeartPulse,
  retail: ShoppingBag,
  commercial: Building2,
  "hotels-apartments": Hotel,
  restaurants: UtensilsCrossed,
  churches: Church,
}

export function ProjectsShowcase() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Commercial projects"
              title={
                <>
                  Trusted by <span className="text-brand">{company.clientsServed}</span> Mankato-area businesses and
                  institutions.
                </>
              }
              description="Schools, clinics, retail centers, restaurants, churches and more, from new construction to remodels."
            />
          </Reveal>
          <Reveal delay={0.1} className="flex shrink-0 gap-3">
            <Link href="/projects" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 font-semibold")}>
              View projects <ArrowRight />
            </Link>
            <Link
              href="/commercial/request-a-bid"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5 font-semibold")}
            >
              Request a bid
            </Link>
          </Reveal>
        </div>

        {/* Sectors */}
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {projectSectors.map((sector, i) => {
            const Icon = sectorIcons[sector.slug] ?? Building2
            return (
              <li key={sector.slug}>
                <Reveal delay={0.04 * i} className="h-full">
                  <Link
                    href={`/projects?sector=${sector.slug}`}
                    className="group flex h-full flex-col rounded-xl border p-4 transition-colors hover:border-brand hover:bg-brand-subtle"
                  >
                    <Icon className="size-6 text-brand" />
                    <span className="mt-3 font-semibold">{sector.name}</span>
                    <span className="text-sm text-muted-foreground">{sector.clients.length} clients</span>
                  </Link>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Client-name ticker */}
      <div
        className="mt-12 flex overflow-hidden mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        aria-label="Selected clients"
      >
        <ul className="flex shrink-0 animate-marquee gap-3 pr-3 hover:paused motion-reduce:animate-none">
          {/* Rendered twice so the -50% loop is seamless; the copy is hidden from screen readers.
              One set of all featured names is already wider than a desktop screen. */}
          {[...featuredClients, ...featuredClients].map((name, i) => (
            <li
              key={`${name}-${i}`}
              aria-hidden={i >= featuredClients.length}
              className="rounded-full border bg-muted/60 px-5 py-2.5 font-heading text-sm font-semibold whitespace-nowrap text-foreground/80"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
