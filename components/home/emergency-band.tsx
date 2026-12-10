import Link from "next/link"
import { ArrowRight, Droplets, Flame, Phone, Siren, ThermometerSnowflake } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Reveal } from "@/components/site/reveal"
import { company, emergencyHref } from "@/lib/site-config"
import { cn } from "@/lib/utils"

// TODO(MRI): confirm who 24/7 service covers and any after-hours number or fee (content question 10).
const emergencies = [
  { icon: ThermometerSnowflake, label: "No heat" },
  { icon: Droplets, label: "Burst or leaking pipes" },
  { icon: Flame, label: "Water heater failure" },
]

export function EmergencyBand() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-0 size-[520px] -translate-x-1/3 -translate-y-1/2 rounded-full bg-brand/30 blur-3xl"
      />
      <Reveal className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-8 lg:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 text-sm font-semibold">
            <Siren className="size-4" /> 24/7 Emergency Service
          </p>
          <h2 className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Emergencies don&apos;t wait for business hours. Neither do we.
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {emergencies.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-ink-border bg-white/5 px-4 py-2 text-sm"
              >
                <Icon className="size-4 text-brand-light" /> {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-ink-border bg-white/5 p-6 backdrop-blur sm:p-8">
          <p className="text-ink-muted">Call any time, day or night</p>
          <a
            href={company.emergencyPhoneHref}
            className="mt-1 block font-heading text-4xl font-extrabold tracking-tight hover:text-brand-light sm:text-5xl"
          >
            {company.emergencyPhone}
          </a>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={company.emergencyPhoneHref}
              className={cn(buttonVariants({ size: "lg" }), "h-12 text-base font-semibold sm:flex-1")}
            >
              <Phone /> Call Now
            </a>
            <Link
              href={emergencyHref}
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "h-12 text-base font-semibold text-ink-foreground sm:flex-1 hover:bg-white/10 hover:text-ink-foreground"
              )}
            >
              What to do first <ArrowRight />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
