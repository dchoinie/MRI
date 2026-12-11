import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  DraftingCompass,
  Droplets,
  Fan,
  Hammer,
  MessageSquare,
  Phone,
  Store,
  Users,
  Wrench,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { company, estimateHref } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/site/json-ld";
import { PageTransition } from "@/components/site/page-transition";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/commercial/design-build");

export default function DesignBuildPage() {
  return (
    <PageTransition>
      <JsonLd data={serviceJsonLd("/commercial/design-build")} />
      <Header />
      <WhatChanges />
      <Schedule />
      <Budget />
      <GoodFit />
      <Closing />
    </PageTransition>
  );
}

/* ------------------------------------------------------------------ */
/* Header: the aside compares the two delivery methods as flow charts.  */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <PageHeader
      variant="commercial"
      crumbs={[
        { title: "Home", href: "/" },
        { title: "Commercial", href: "/commercial" },
      ]}
      current="Design-Build"
      eyebrow="Design-build"
      icon={DraftingCompass}
      title="One team from the first sketch to the final inspection."
      description="Design-build is one of our specialties. We design, price and install your plumbing and HVAC under a single contract, with comprehensive solutions that fit your needs and your budget."
      actions={[
        { label: "Start a Project", href: estimateHref, icon: MessageSquare },
        { label: "How It Works", href: "#schedule", icon: ArrowDown, variant: "outline" },
      ]}
      stats={[
        { value: "1", label: "Contract" },
        { value: "1", label: "Point of contact" },
        { value: "Start → finish", label: "Scope" },
        { value: company.clientsServed, label: "Commercial clients" },
      ]}
      aside={<DeliveryDiagram />}
    />
  );
}

function DeliveryDiagram() {
  const traditional = ["Owner", "Engineer", "Bid", "Contractor"];
  const designBuild = ["Owner", "MRI"];

  return (
    <div className="space-y-4 font-mono text-xs">
      <div className="border border-ink-border bg-ink/80 p-5 backdrop-blur">
        <p className="tracking-widest text-ink-muted uppercase">Traditional · design-bid-build</p>
        <ol className="mt-4 flex flex-wrap items-center gap-2">
          {traditional.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              <span className="border border-dashed border-ink-border px-3 py-2 text-ink-muted">
                {step}
              </span>
              {i < traditional.length - 1 && <ArrowRight className="size-3.5 text-ink-muted" />}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-ink-muted">3 handoffs · separate contracts</p>
      </div>

      <div className="border border-brand bg-ink/80 p-5 backdrop-blur">
        <p className="tracking-widest text-brand-light uppercase">Design-build</p>
        <ol className="mt-4 flex items-center gap-2">
          {designBuild.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              <span
                className={cn(
                  "px-4 py-2 font-sans text-sm font-bold",
                  i === 1 ? "bg-brand text-brand-foreground" : "border border-ink-border",
                )}
              >
                {step}
              </span>
              {i < designBuild.length - 1 && <ArrowRight className="size-4 text-brand-light" />}
            </li>
          ))}
          <li className="ml-2 text-ink-muted">design + price + build</li>
        </ol>
        <p className="mt-3 text-ink-foreground">1 handoff · 1 contract · 1 team accountable</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* What changes: "instead of" vs "you get" rows.                         */
/* ------------------------------------------------------------------ */

const changes = [
  {
    instead: "Chasing the engineer, the bidders and the installer separately",
    get: "One contact who owns the mechanical scope from start to finish",
  },
  {
    instead: "Designs that come back over budget and get redrawn",
    get: "A design built around your budget from day one",
  },
  {
    instead: "Gaps between what was drawn and what can be built",
    get: "The people designing it are the people installing it",
  },
  {
    instead: "Waiting for full drawings before anyone can start",
    get: "Design and pricing that move together, so work starts sooner",
  },
];

function WhatChanges() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Why design-build"
          title="Fewer handoffs. Fewer surprises."
        />
      </Reveal>

      <div className="mt-12 overflow-hidden border">
        <div className="hidden grid-cols-2 border-b bg-muted/60 font-mono text-xs tracking-widest uppercase md:grid">
          <p className="px-6 py-3 text-muted-foreground">Instead of</p>
          <p className="border-l px-6 py-3 text-brand">You get</p>
        </div>
        <ul className="divide-y">
          {changes.map((row, i) => (
            <Reveal as="li" key={row.get} delay={0.05 * i} className="grid md:grid-cols-2">
              <p className="px-6 pt-5 text-muted-foreground line-through decoration-muted-foreground/40 md:py-6">
                {row.instead}
              </p>
              <p className="flex gap-3 px-6 pt-2 pb-5 font-semibold md:border-l md:py-6">
                <ArrowRight className="mt-1 size-4 shrink-0 text-brand" />
                {row.get}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Schedule: a Gantt-style chart where phases overlap.                   */
/* ------------------------------------------------------------------ */

// TODO(MRI): confirm MRI pulls mechanical permits and does test & balance (content question 5).
// Start and length are in arbitrary weeks across a 12-column chart; illustrative only.
const phases = [
  { title: "Discovery", start: 0, length: 2, body: "We walk the site, learn how the building is used and set the budget and goals." },
  { title: "Design & budget", start: 1, length: 3, body: "We lay out the plumbing and HVAC systems and price them as we go." },
  { title: "Approval & permits", start: 3, length: 2, body: "You sign off on one design and one price; we handle mechanical permits." },
  { title: "Install", start: 4, length: 6, body: "Our crews build what we designed, coordinated with the GC and other trades." },
  { title: "Start-up & inspection", start: 9, length: 2, body: "We start up, test and balance the systems and meet the inspections." },
  { title: "Turnover & service", start: 10, length: 2, body: "Training, documents and a service agreement to keep it running." },
];

function Schedule() {
  return (
    <section id="schedule" className="scroll-mt-24 bg-muted/60">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Phases overlap, so projects move faster."
            description="In design-build, design and pricing happen together and work can start before every last detail is drawn. Here's how a typical project flows."
          />
        </Reveal>

        <Reveal delay={0.1}>
          {/* Fits a phone screen (no sideways scroll), so the overlap is visible everywhere. */}
          <div className="mt-12 border bg-background p-4 sm:p-8">
            <div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-3 border-b pb-3 font-mono text-[0.65rem] tracking-widest text-muted-foreground uppercase sm:grid-cols-[11rem_1fr] sm:gap-4 sm:text-xs">
                <span>Phase</span>
                <div className="grid grid-cols-12">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span key={i} className={cn("text-center whitespace-nowrap", i % 3 !== 0 && "opacity-0")}>
                      {i % 3 === 0 ? (
                        <>
                          <span className="hidden sm:inline">Wk </span>
                          {i + 1}
                        </>
                      ) : (
                        "."
                      )}
                    </span>
                  ))}
                </div>
              </div>
              <ol className="mt-2">
                {phases.map((phase, i) => (
                  <li
                    key={phase.title}
                    className="grid grid-cols-[6.5rem_1fr] items-center gap-3 py-2 sm:grid-cols-[11rem_1fr] sm:gap-4"
                  >
                    <span className="text-xs leading-snug font-semibold sm:text-sm">
                      <span className="mr-2 hidden font-mono text-xs text-muted-foreground sm:inline">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {phase.title}
                    </span>
                    <div className="relative grid h-9 grid-cols-12 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px)] bg-size-[calc(100%/12)_100%]">
                      <span
                        className={cn(
                          "my-1 rounded-sm",
                          phase.title === "Install" ? "bg-brand" : "bg-ink",
                        )}
                        style={{ gridColumn: `${phase.start + 1} / span ${phase.length}` }}
                      />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Illustrative timeline. Every project&apos;s schedule is set during discovery.
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase, i) => (
            <Reveal as="li" key={phase.title} delay={0.04 * i}>
              <p className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-lg font-bold">{phase.title}</h3>
              <p className="mt-1 leading-relaxed text-muted-foreground">{phase.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Budget: a single strong statement with three supporting points.      */
/* ------------------------------------------------------------------ */

const budgetPoints = [
  { title: "Early pricing", body: "You see costs while the design is still flexible, not after it's finished." },
  { title: "Real options", body: "Equipment and layout choices at different price points, explained plainly." },
  { title: "Fewer change orders", body: "When the designer and installer are the same team, fewer surprises show up in the field." },
];

function Budget() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20">
        <Reveal>
          <p className="font-mono text-xs tracking-widest text-brand uppercase">Designed to your budget</p>
          <p className="mt-4 font-heading text-4xl leading-tight font-extrabold text-balance sm:text-5xl">
            Your budget shapes the design, not the other way around.
          </p>
        </Reveal>
        <dl className="space-y-6 border-l-2 border-brand pl-8">
          {budgetPoints.map((point, i) => (
            <Reveal key={point.title} delay={0.06 * i}>
              <dt className="text-lg font-bold">{point.title}</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">{point.body}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Good fit: project types plus the trades included.                     */
/* ------------------------------------------------------------------ */

const fits = [
  { icon: Store, title: "Tenant build-outs", body: "New layouts in malls, offices and retail space." },
  { icon: Building2, title: "Renovations", body: "Updating systems in buildings that stay in use." },
  { icon: Hammer, title: "Additions", body: "Extending plumbing and HVAC to new space." },
  { icon: Users, title: "Owner-led projects", body: "Owners who want one accountable partner." },
];

const trades = [
  { icon: Droplets, title: "Plumbing", href: "/commercial/plumbing" },
  { icon: Fan, title: "HVAC", href: "/commercial/hvac" },
  { icon: Wrench, title: "Service agreements", href: "/commercial/service-agreements" },
];

function GoodFit() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:px-8 lg:py-28">
        <div>
          <Reveal>
            <SectionHeading tone="dark" eyebrow="A good fit for" title="Projects where one partner makes the difference." />
          </Reveal>
          <ul className="mt-10 grid gap-px overflow-hidden border border-ink-border bg-ink-border sm:grid-cols-2">
            {fits.map(({ icon: Icon, title, body }, i) => (
              <Reveal as="li" key={title} delay={0.05 * i} className="bg-ink p-6">
                <Icon className="size-6 text-brand-light" />
                <p className="mt-4 text-lg font-bold">{title}</p>
                <p className="mt-1 text-ink-muted">{body}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1} className="lg:pt-24">
          <p className="font-mono text-xs tracking-widest text-ink-muted uppercase">Trades in-house</p>
          <ul className="mt-4 divide-y divide-ink-border border-y border-ink-border">
            {trades.map(({ icon: Icon, title, href }) => (
              <li key={href}>
                <Link href={href} className="group flex items-center gap-4 py-5">
                  <Icon className="size-5 text-brand-light" />
                  <span className="flex-1 text-lg font-semibold">{title}</span>
                  <ArrowRight className="size-5 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink-foreground" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted">
            Plumbing and HVAC designed together fit together, with no clashes between pipe,
            duct and equipment.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing: a red band inviting a first conversation.                    */
/* ------------------------------------------------------------------ */

function Closing() {
  return (
    <section className="bg-brand text-brand-foreground">
      <Reveal className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <DraftingCompass className="mx-auto size-10" />
        <h2 className="mt-6 text-4xl font-extrabold text-balance sm:text-5xl">
          Every design-build project starts with a conversation.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">
          No drawings yet? That&apos;s the point. Tell us what you&apos;re planning and
          we&apos;ll take it from there.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={estimateHref}
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "h-13 px-7 text-base font-semibold")}
          >
            <MessageSquare /> Start a Project
          </Link>
          <a
            href={company.phoneHref}
            className={cn(
              buttonVariants({ variant: "ghost", size: "lg" }),
              "h-13 border border-white/40 px-7 text-base font-semibold text-brand-foreground hover:bg-white/10 hover:text-brand-foreground",
            )}
          >
            <Phone /> {company.phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
