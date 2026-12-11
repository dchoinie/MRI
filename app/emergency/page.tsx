import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Droplets,
  Flame,
  Heater,
  Phone,
  Siren,
  Snowflake,
  ThermometerSnowflake,
  TriangleAlert,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading, Tbd } from "@/components/site/section-heading";
import { company, estimateHref } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/site/json-ld";
import { PageTransition } from "@/components/site/page-transition";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/emergency");

// TODO(MRI): who 24/7 service covers, any after-hours number or fee (content question 10).
export default function EmergencyPage() {
  return (
    <PageTransition>
      <JsonLd data={serviceJsonLd("/emergency")} />
      <PageHeader
        current="Emergency Service"
        eyebrow="24/7 emergency service"
        icon={Siren}
        title="Plumbing or heating emergency? Call now."
        description="We answer day or night. While you wait, the steps below can limit the damage and keep your family safe."
        actions={[
          { label: `Call ${company.emergencyPhone}`, href: company.emergencyPhoneHref, icon: Phone },
          { label: "What To Do First", href: "#steps", icon: ArrowRight, variant: "outline" },
        ]}
        aside={
          <a
            href={company.emergencyPhoneHref}
            className="group block rounded-2xl bg-brand p-8 text-brand-foreground shadow-2xl transition-colors hover:bg-brand-hover sm:p-10"
          >
            <span className="flex items-center gap-2 text-sm font-semibold tracking-wider uppercase">
              <span className="relative flex size-3">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/70 motion-reduce:hidden" />
                <span className="relative inline-flex size-3 rounded-full bg-white" />
              </span>
              Answering 24/7
            </span>
            <span className="mt-6 block font-heading text-5xl font-extrabold tracking-tight sm:text-6xl">
              {company.emergencyPhone}
            </span>
            <span className="mt-4 flex items-center gap-2 font-semibold">
              <Phone className="size-5" /> Tap to call
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-6 block border-t border-white/25 pt-4 text-sm text-white/85">
              After-hours details{" "}
              <Tbd note="After-hours number or fee (content question 10)">TBD</Tbd>
            </span>
          </a>
        }
      />
      <GasWarning />
      <Steps />
      <CanItWait />
    </PageTransition>
  );
}

/* Gas first: the one case where you call someone else before us. */
function GasWarning() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-col gap-5 rounded-2xl border-2 border-amber-400 bg-amber-50 p-6 text-amber-950 sm:flex-row sm:items-center sm:p-8">
          <TriangleAlert className="size-10 shrink-0 text-amber-600" />
          <div>
            <p className="text-xl font-bold">Smell gas? Get out first.</p>
            <p className="mt-1 leading-relaxed">
              Don&apos;t flip switches, use phones or start a car near the house. Leave right away,
              then call 911 or your gas utility from outside. Call us once you&apos;re safe.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* Steps: one panel per emergency, with numbered first steps. */
const emergencies = [
  {
    id: "no-heat",
    icon: ThermometerSnowflake,
    title: "No heat",
    steps: [
      "Check that the thermostat is set to Heat and the batteries aren't dead.",
      "Check the furnace power switch and breaker, and replace a clogged filter.",
      "Still no heat? Call us. Open cabinet doors under sinks to help keep pipes from freezing.",
    ],
  },
  {
    id: "burst-pipe",
    icon: Droplets,
    title: "Burst or leaking pipe",
    steps: [
      "Shut off the main water valve, usually where the water line enters the house.",
      "Turn off power to any wet area at the breaker if it's safe to reach.",
      "Open a faucet on the lowest floor to drain the lines, then call us.",
    ],
    link: { title: "Finding your shut-off valve", href: "/residential/plumbing#shut-off" },
  },
  {
    id: "water-heater",
    icon: Heater,
    title: "Water heater leaking",
    steps: [
      "Turn off the cold water supply valve on top of the heater.",
      "Turn the gas valve to Off or Pilot, or switch off the breaker for an electric heater.",
      "Keep people and pets away from the hot water, then call us.",
    ],
    link: { title: "Water heaters", href: "/residential/water-heaters" },
  },
  {
    id: "no-cooling",
    icon: Snowflake,
    title: "No cooling in extreme heat",
    steps: [
      "Check the thermostat, the breakers and the filter.",
      "If you see ice on the lines, turn the system off so it can thaw.",
      "Close blinds, run fans and check on anyone vulnerable to heat while you wait for us.",
    ],
    link: { title: "Cooling", href: "/residential/cooling#before-you-call" },
  },
];

function Steps() {
  return (
    <section id="steps" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <SectionHeading eyebrow="While you wait" title="What to do first." />
      </Reveal>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {emergencies.map(({ id, icon: Icon, title, steps, link }, i) => (
          <Reveal key={id} delay={0.05 * i} className="flex">
            <article id={id} className="flex flex-1 scroll-mt-28 overflow-hidden rounded-2xl border">
              <div className="w-2 shrink-0 bg-brand" />
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <Icon className="size-7 text-brand" />
                  <h3 className="text-2xl font-bold">{title}</h3>
                </div>
                <ol className="mt-6 flex-1 space-y-4">
                  {steps.map((step, s) => (
                    <li key={step} className="flex gap-4">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ink font-heading text-sm font-bold text-ink-foreground">
                        {s + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-5">
                  <a
                    href={company.emergencyPhoneHref}
                    className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 font-semibold")}
                  >
                    <Phone /> {company.emergencyPhone}
                  </a>
                  {link && (
                    <Link href={link.href} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                      {link.title} <ArrowRight className="size-4" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* Can it wait? Helps people avoid an after-hours call when it isn't urgent. */
function CanItWait() {
  return (
    <section className="border-t bg-muted/50">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-20">
        <Reveal className="rounded-2xl bg-ink p-8 text-ink-foreground">
          <Siren className="size-7 text-brand-light" />
          <h2 className="mt-4 text-2xl font-bold">Call now</h2>
          <ul className="mt-4 space-y-2 text-ink-muted">
            {["No heat in cold weather", "Water you can't stop", "A leaking water heater", "No water at all", "Sewage backing up"].map((item) => (
              <li key={item} className="flex gap-3">
                <Flame className="mt-1 size-4 shrink-0 text-brand-light" /> {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="rounded-2xl border bg-background p-8">
          <CalendarClock className="size-7 text-brand" />
          <h2 className="mt-4 text-2xl font-bold">Can usually wait for business hours</h2>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            {["A dripping faucet", "A running toilet", "A noisy but working furnace", "A slow drain", "Planning a replacement"].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-muted-foreground/50" /> {item}
              </li>
            ))}
          </ul>
          <Link href={estimateHref} className="mt-6 inline-flex items-center gap-1 font-semibold text-brand hover:underline">
            Request service <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
