import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  ClipboardList,
  Droplets,
  Flame,
  Gauge,
  Heater,
  Phone,
  ShieldCheck,
  Siren,
  Thermometer,
  Wrench,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading, Tbd } from "@/components/site/section-heading";
import { type Faq, FaqList } from "@/components/services/faq-list";
import { company, estimateHref } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/site/json-ld";
import { PageTransition } from "@/components/site/page-transition";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/residential/water-heaters");

export default function WaterHeatersPage() {
  return (
    <PageTransition>
      <JsonLd data={serviceJsonLd("/residential/water-heaters")} />
      <Header />
      <WarningSigns />
      <TankVsTankless />
      <Brands />
      <Care />
      <Questions />
    </PageTransition>
  );
}

/* ------------------------------------------------------------------ */
/* Header: the aside is a lifespan meter instead of a photo.           */
/* ------------------------------------------------------------------ */

const lifespan = [
  { range: "0–7 yrs", label: "Healthy", note: "Flush it yearly", className: "bg-white/15" },
  { range: "8–12 yrs", label: "Plan ahead", note: "Budget for a replacement", className: "bg-brand/60" },
  { range: "12+ yrs", label: "Replace soon", note: "Before it leaks", className: "bg-brand" },
];

function Header() {
  return (
    <PageHeader
      crumbs={[
        { title: "Home", href: "/" },
        { title: "Residential", href: "/residential" },
      ]}
      current="Water Heaters"
      eyebrow="Water heaters"
      icon={Heater}
      title="Hot water you can count on, every morning."
      description="Water heater repair and replacement for Mankato homes. We install A.O. Smith and State water heaters and handle the rebate paperwork on qualifying Energy Star models."
      actions={[
        { label: "Request an Estimate", href: estimateHref, icon: ClipboardList },
        {
          label: "Leaking Now?",
          href: company.emergencyPhoneHref,
          icon: Siren,
          variant: "outline",
        },
      ]}
      points={[
        { icon: ShieldCheck, label: "Licensed, Bonded & Insured" },
        { icon: BadgePercent, label: "Energy Star rebate help" },
      ]}
      aside={
        <div className="rounded-2xl border border-ink-border bg-white/5 p-6 backdrop-blur sm:p-8">
          <p className="text-sm font-semibold tracking-wider text-brand-light uppercase">
            How old is yours?
          </p>
          <p className="mt-2 text-2xl font-bold">
            Most tank water heaters last 8 to 12 years.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-1.5">
            {lifespan.map((stage) => (
              <div key={stage.range}>
                <div className={cn("h-3 rounded-full", stage.className)} />
                <p className="mt-3 font-heading text-lg font-bold">{stage.range}</p>
                <p className="text-sm font-semibold">{stage.label}</p>
                <p className="mt-1 text-xs text-ink-muted">{stage.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 border-t border-ink-border pt-4 text-sm text-ink-muted">
            Not sure of the age? The manufacture date is usually on the label or coded
            into the serial number. Call us with it and we&apos;ll tell you.
          </p>
        </div>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* Warning signs: rows with an urgency tag on each.                    */
/* ------------------------------------------------------------------ */

const urgency = {
  now: { label: "Call now", className: "bg-brand text-brand-foreground" },
  soon: { label: "Schedule soon", className: "bg-amber-100 text-amber-900" },
  plan: { label: "Plan ahead", className: "bg-muted text-foreground" },
} as const;

const signs: { icon: typeof Droplets; title: string; body: string; level: keyof typeof urgency }[] = [
  {
    icon: Droplets,
    title: "Water pooling around the tank",
    body: "A leaking tank can't be repaired and can fail without warning. Shut off the water supply to the heater and call.",
    level: "now",
  },
  {
    icon: Flame,
    title: "Pilot won't stay lit or no hot water",
    body: "Often a thermocouple, gas valve or heating element problem, and usually a quick repair.",
    level: "soon",
  },
  {
    icon: Droplets,
    title: "Rusty or discolored hot water",
    body: "Can mean the inside of the tank is corroding, especially in an older heater.",
    level: "soon",
  },
  {
    icon: Gauge,
    title: "Rumbling, popping or banging",
    body: "Sediment has built up in the bottom of the tank, which wastes energy and wears it out faster.",
    level: "soon",
  },
  {
    icon: Thermometer,
    title: "Hot water runs out faster than it used to",
    body: "Sediment, a failing element, or a tank that's too small for your household.",
    level: "plan",
  },
  {
    icon: Heater,
    title: "It's more than 10 years old",
    body: "Replacing on your schedule costs less than an emergency swap after a leak.",
    level: "plan",
  },
];

function WarningSigns() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Warning signs"
          title="What is your water heater telling you?"
          description="Some problems can wait for a convenient appointment. A leaking tank can't."
        />
      </Reveal>

      <ul className="mt-12 divide-y border-y">
        {signs.map(({ icon: Icon, title, body, level }, i) => (
          <Reveal
            as="li"
            key={title}
            delay={0.04 * i}
            className="grid gap-3 py-6 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-6"
          >
            <span className="hidden size-11 items-center justify-center rounded-lg bg-brand-subtle text-brand sm:flex">
              <Icon className="size-5" />
            </span>
            <span>
              <span className="block text-lg font-bold">{title}</span>
              <span className="mt-1 block leading-relaxed text-muted-foreground">{body}</span>
            </span>
            <span
              className={cn(
                "w-fit rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase sm:justify-self-end",
                urgency[level].className,
              )}
            >
              {urgency[level].label}
            </span>
          </Reveal>
        ))}
      </ul>

      <Reveal delay={0.1} className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href={company.emergencyPhoneHref}
          className={cn(buttonVariants({ size: "lg" }), "h-12 px-6 text-base font-semibold")}
        >
          <Phone /> Leak? Call 24/7: {company.emergencyPhone}
        </a>
        <Link
          href={estimateHref}
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-12 px-6 text-base font-semibold",
          )}
        >
          Schedule a repair <ArrowRight />
        </Link>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Tank vs tankless: a real comparison table.                          */
/* ------------------------------------------------------------------ */

const comparison = [
  { label: "Upfront cost", tank: "Lower", tankless: "Higher" },
  { label: "Typical lifespan", tank: "8–12 years", tankless: "Up to 20 years" },
  { label: "Hot water supply", tank: "Limited by tank size", tankless: "Continuous, on demand" },
  { label: "Space needed", tank: "Floor space for the tank", tankless: "Compact, wall-mounted" },
  { label: "Energy use", tank: "Keeps a full tank hot all day", tankless: "Heats water only when you use it" },
  { label: "Best for", tank: "Most homes; simple like-for-like swaps", tankless: "Big households, long showers, tight spaces" },
];

function TankVsTankless() {
  return (
    <section className="bg-muted/60">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Choosing a new one"
            title="Tank or tankless?"
            description="Both have their place. Here's how they compare. We'll recommend the right size and type for your household."
          />
        </Reveal>

        <Reveal delay={0.1}>
          {/* Phones: each feature becomes a label row above the two answers, so both
              columns stay visible without sideways scrolling. */}
          <div className="mt-12 overflow-hidden rounded-2xl border bg-background shadow-sm">
            <table className="w-full text-left">
              <caption className="sr-only">Tank and tankless water heaters compared</caption>
              <thead>
                <tr className="border-b">
                  <th scope="col" className="hidden w-1/4 p-5 sm:table-cell lg:p-6">
                    <span className="sr-only">Feature</span>
                  </th>
                  <th scope="col" className="w-1/2 p-4 sm:w-auto sm:p-5 lg:p-6">
                    <span className="flex items-center gap-2 font-heading text-lg font-bold sm:gap-3 sm:text-xl">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-ink text-ink-foreground sm:size-10">
                        <Heater className="size-5" />
                      </span>
                      Tank
                    </span>
                  </th>
                  <th scope="col" className="w-1/2 bg-brand-subtle p-4 sm:w-auto sm:p-5 lg:p-6">
                    <span className="flex items-center gap-2 font-heading text-lg font-bold sm:gap-3 sm:text-xl">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground sm:size-10">
                        <Flame className="size-5" />
                      </span>
                      <Tbd note="Confirm whether MRI installs tankless (content question 5)">
                        Tankless
                      </Tbd>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {comparison.map((row) => (
                  <Fragment key={row.label}>
                    <tr className="border-b-0! bg-muted/50 sm:hidden">
                      <th
                        scope="colgroup"
                        colSpan={2}
                        className="px-4 pt-3 pb-2 font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                      >
                        {row.label}
                      </th>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="hidden p-5 text-sm font-semibold text-muted-foreground sm:table-cell lg:p-6"
                      >
                        {row.label}
                      </th>
                      <td className="p-4 align-top text-sm sm:p-5 sm:text-base lg:p-6">{row.tank}</td>
                      <td className="bg-brand-subtle/60 p-4 align-top text-sm sm:p-5 sm:text-base lg:p-6">
                        {row.tankless}
                      </td>
                    </tr>
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Brands: two big split panels plus a rebate note.                    */
/* ------------------------------------------------------------------ */

function Brands() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Brands we install"
          title="Built to last, backed by the manufacturer."
        />
      </Reveal>

      <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1fr_1.1fr]">
        {[
          { name: "A.O. Smith", body: "Quality residential and commercial water heaters." },
          { name: "State", body: "Quality residential and commercial water heaters." },
        ].map((brand, i) => (
          <Reveal key={brand.name} delay={0.08 * i} className="flex">
            {/* Swap the wordmark for the official logo later (content plan §4). */}
            <div className="flex flex-1 flex-col justify-between rounded-2xl border p-8">
              <p className="font-heading text-4xl font-extrabold tracking-tight">{brand.name}</p>
              <p className="mt-10 leading-relaxed text-muted-foreground">{brand.body}</p>
            </div>
          </Reveal>
        ))}

        <Reveal delay={0.16} className="flex">
          <div className="flex flex-1 flex-col rounded-2xl bg-ink p-8 text-ink-foreground">
            <BadgePercent className="size-8 text-brand-light" />
            <h3 className="mt-5 text-2xl font-bold">Energy Star rebates</h3>
            <p className="mt-2 flex-1 leading-relaxed text-ink-muted">
              Many Energy Star water heaters qualify for rebates. We&apos;ll help you find a
              model that qualifies and fill out the rebate forms for you.
            </p>
            <Link
              href="/financing"
              className="mt-6 inline-flex items-center gap-1 font-semibold text-brand-light hover:underline"
            >
              Financing &amp; rebates <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Care: three habits that add years, on a red band.                    */
/* ------------------------------------------------------------------ */

const habits = [
  {
    icon: Droplets,
    title: "Flush it once a year",
    body: "Draining a few gallons clears the sediment that makes tanks rumble and fail early.",
  },
  {
    icon: Gauge,
    title: "Test the relief valve",
    body: "The temperature and pressure relief valve is a key safety device. Make sure it opens and closes freely.",
  },
  {
    icon: Wrench,
    title: "Check the anode rod",
    body: "This sacrificial rod protects the tank from rust. Replacing a worn one can add years of life.",
  },
];

function Care() {
  return (
    <section className="bg-brand text-brand-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-16 lg:px-8 lg:py-20">
        <Reveal>
          <h2 className="text-3xl font-bold sm:text-4xl">Make it last longer.</h2>
          <p className="mt-3 text-white/85">
            A little maintenance goes a long way. We can take care of all three on a
            service visit or{" "}
            <Link href="/maintenance-plans" className="font-semibold underline underline-offset-4">
              maintenance plan
            </Link>
            .
          </p>
        </Reveal>
        <ul className="grid gap-6 sm:grid-cols-3">
          {habits.map(({ icon: Icon, title, body }, i) => (
            <Reveal as="li" key={title} delay={0.06 * i}>
              <Icon className="size-7" />
              <h3 className="mt-3 text-lg font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/85">{body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ: accordion beside a short list of related pages.                 */
/* ------------------------------------------------------------------ */

const faqs: Faq[] = [
  {
    question: "How long does a water heater last?",
    answer:
      "Most tank water heaters last 8 to 12 years. Yearly flushing and replacing a worn anode rod can help yours reach the long end of that range.",
  },
  {
    question: "My water heater is leaking. What should I do?",
    answer:
      "Turn off the cold water supply valve on top of the heater, then turn the gas valve to Off or switch off the breaker for an electric heater. Then call us. A leaking tank usually needs to be replaced, and we offer 24/7 emergency service.",
  },
  {
    question: "Can you repair my water heater, or does it need replacing?",
    answer:
      "Problems with the pilot, thermocouple, gas valve, heating elements or relief valve can usually be repaired. A leaking tank can't. We'll tell you honestly which makes more sense for your heater's age and condition.",
  },
  {
    question: "What size water heater do I need?",
    answer:
      "It depends on how many people live in your home and how much hot water you use at once. Most households use a 40- or 50-gallon tank. We'll help you choose the right size.",
  },
  {
    question: "Are there rebates for a new water heater?",
    answer:
      "Many Energy Star water heaters qualify for rebates. We'll help you find a model that qualifies and fill out the rebate paperwork for you.",
  },
];

const related = [
  { title: "Plumbing", href: "/residential/plumbing" },
  { title: "In-floor heating", href: "/residential/radiant-heating" },
  { title: "Maintenance plans", href: "/maintenance-plans" },
  { title: "Financing & rebates", href: "/financing" },
];

function Questions() {
  return (
    <section className="border-t">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Water heater questions." />
          <nav aria-label="Related pages" className="mt-10">
            <p className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
              Related
            </p>
            <ul className="mt-3 space-y-2">
              {related.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 font-semibold hover:text-brand"
                  >
                    <ArrowRight className="size-4 text-brand transition-transform group-hover:translate-x-0.5" />
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
        <Reveal delay={0.1}>
          <FaqList faqs={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
