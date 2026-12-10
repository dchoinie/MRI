import Link from "next/link"
import { ArrowRight, Clock, MapPin, Navigation } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { ImagePlaceholder } from "@/components/site/image-placeholder"
import { Reveal } from "@/components/site/reveal"
import { SectionHeading, Tbd } from "@/components/site/section-heading"
import { company } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function LocalTeam() {
  return (
    <section className="bg-muted/60">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
        <Reveal className="relative">
          <ImagePlaceholder
            label="Photo: MRI building at 20 Map Drive (current)"
            className="aspect-[4/3] w-full"
          />
          <a
            href={company.mapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-4 -bottom-6 flex items-center gap-3 rounded-xl border bg-background p-4 shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <MapPin className="size-5 text-brand" />
            <span className="text-sm">
              <span className="block font-semibold">
                {company.address.street}, {company.address.city}
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                Get directions <Navigation className="size-3" />
              </span>
            </span>
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <SectionHeading
            eyebrow="Based in Mankato"
            title={
              <>
                Your neighbors in the trade since <Tbd note="Founding year (content question 1)">[year]</Tbd>.
              </>
            }
            description="Our managers bring decades of hands-on plumbing, HVAC and estimating experience, and every one of them keeps learning through annual continuing education."
          />

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href="/about/team" className={cn(buttonVariants({ size: "lg" }), "h-11 w-fit px-5 font-semibold")}>
              Meet the team <ArrowRight />
            </Link>
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="size-4 text-brand" /> Office hours {company.hours}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
