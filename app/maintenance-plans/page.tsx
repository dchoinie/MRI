import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Check,
  ClipboardList,
  Flame,
  House,
  Phone,
  Snowflake,
  Wrench,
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

export const metadata: Metadata = pageMetadata("/maintenance-plans");

// TODO(MRI): what plans include, visit frequency, perks and pricing (content question 14).
export default function MaintenancePlansPage() {
  return (
    <PageTransition>
      <JsonLd data={serviceJsonLd("/maintenance-plans")} />
      <PageHeader
        current="Maintenance Plans"
        eyebrow="Maintenance plans"
        icon={CalendarCheck}
        title="Tune-ups that keep you comfortable all year."
        description="The proven professionals at MRI can keep your plumbing and heating at optimal efficiency with a routine maintenance agreement, for your home or your business."
        actions={[
          { label: "Sign Up for a Plan", href: estimateHref, icon: ClipboardList },
          { label: `Call ${company.phone}`, href: company.phoneHref, icon: Phone, variant: "outline" },
        ]}
        aside={
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Snowflake, season: "Spring", title: "Cooling tune-up", note: "Before the first heat wave" },
              { icon: Flame, season: "Fall", title: "Heating tune-up", note: "Before the first cold snap" },
            ].map(({ icon: Icon, season, title, note }) => (
              <div key={season} className="rounded-2xl border border-ink-border bg-white/5 p-6 backdrop-blur">
                <Icon className="size-7 text-brand-light" />
                <p className="mt-6 text-sm font-semibold tracking-wider text-brand-light uppercase">{season}</p>
                <p className="mt-1 text-xl font-bold">{title}</p>
                <p className="mt-1 text-sm text-ink-muted">{note}</p>
              </div>
            ))}
            <p className="col-span-2 px-1 text-xs text-ink-muted">
              Typical schedule.{" "}
              <Tbd note="Visit frequency (content question 14)">Plan details TBD</Tbd>
            </p>
          </div>
        }
      />
      <Plan />
      <Business />
    </PageTransition>
  );
}

/* Plan: a single plan card beside what a visit covers. */
const covered = [
  "Furnace inspection, cleaning and safety check",
  "Air conditioner inspection and coil cleaning",
  "Filter check and replacement",
  "Thermostat and controls check",
  "Water heater check",
  "A written note of anything that needs attention",
];

const perks = ["Priority scheduling", "Discount on repairs"];

function Plan() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="For your home"
            title="Small check-ups. Fewer surprises."
            description="Regular maintenance keeps your system running efficiently, lowers energy bills, helps equipment last longer and catches small problems before they become costly repairs."
          />
          <ul className="mt-8 space-y-3">
            {covered.map((item) => (
              <li key={item} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            Typical tasks.{" "}
            <Tbd note="What residential plans include (content question 14)">Final checklist TBD</Tbd>
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-3xl border-2 border-brand bg-card p-8 shadow-lg sm:p-10">
            <div className="absolute top-0 right-0 rounded-bl-2xl bg-brand px-4 py-1.5 text-xs font-bold tracking-wider text-brand-foreground uppercase">
              Home plan
            </div>
            <House className="size-9 text-brand" />
            <h3 className="mt-5 text-3xl font-extrabold">Home maintenance plan</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Plan name <Tbd note="What MRI calls its plan, if anything">TBD</Tbd>
            </p>
            <p className="mt-8 font-heading text-5xl font-extrabold">
              <Tbd note="Price, or 'call for pricing' (content question 14)">$—</Tbd>
            </p>
            <p className="mt-1 text-muted-foreground">per year</p>
            <ul className="mt-8 space-y-3 border-t pt-6">
              <li className="flex gap-3">
                <CalendarCheck className="mt-0.5 size-5 shrink-0 text-brand" /> Spring cooling and fall heating visits
              </li>
              {perks.map((perk) => (
                <li key={perk} className="flex gap-3">
                  <Wrench className="mt-0.5 size-5 shrink-0 text-brand" />
                  <Tbd note="Confirm this perk (content question 14)">{perk}</Tbd>
                </li>
              ))}
            </ul>
            <Link href={estimateHref} className={cn(buttonVariants({ size: "lg" }), "mt-8 h-12 w-full text-base font-semibold")}>
              <ClipboardList /> Sign Up
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* Business: send commercial visitors to service agreements. */
function Business() {
  return (
    <section className="border-t bg-muted/50">
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center lg:px-8">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-ink-foreground">
          <Building2 className="size-6" />
        </span>
        <div className="flex-1">
          <h2 className="text-2xl font-bold">Maintaining a commercial building?</h2>
          <p className="mt-1 text-muted-foreground">
            Our commercial service agreements cover heating, cooling and plumbing across one
            building or many.
          </p>
        </div>
        <Link
          href="/commercial/service-agreements"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 w-fit bg-background px-6 text-base font-semibold")}
        >
          Service agreements <ArrowRight />
        </Link>
      </Reveal>
    </section>
  );
}
