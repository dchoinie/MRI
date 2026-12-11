import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  ClipboardList,
  Droplets,
  FileCheck2,
  House,
  Percent,
  Phone,
  Quote,
  ShieldCheck,
  Siren,
  Snowflake,
  Star,
  ThermometerSnowflake,
  Wrench,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { company, emergencyHref, estimateHref, residentialNav } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Home Plumbing, Heating & Cooling Services",
  description:
    "Residential heating, cooling, plumbing, water heaters, in-floor heat and indoor air quality in Mankato, MN. Free estimates on new systems, rebate paperwork help and 24/7 emergency service.",
};

/** Symptom → service shortcuts for the header panel. */
const problems = [
  { icon: ThermometerSnowflake, label: "My furnace isn't heating", href: "/residential/heating" },
  { icon: Snowflake, label: "My A/C isn't cooling", href: "/residential/cooling" },
  { icon: Droplets, label: "I have a leak", href: "/residential/plumbing" },
  { icon: Wrench, label: "No hot water", href: "/residential/water-heaters" },
  { icon: House, label: "I'm building or remodeling", href: "/residential/new-homes-remodels" },
];

export default function ResidentialPage() {
  return (
    <>
      <PageHeader
        current="Residential"
        eyebrow="For your home"
        icon={House}
        title="Plumbing, heating & cooling for Mankato homes."
        description="Repairs, replacements and new installs for every system that keeps your home comfortable, from the team that treats you like their only customer."
        actions={[
          { label: "Request a Free Estimate", href: estimateHref, icon: ClipboardList },
          { label: `Call ${company.phone}`, href: company.phoneHref, icon: Phone, variant: "outline" },
        ]}
        points={[
          { icon: ShieldCheck, label: "Licensed, Bonded & Insured" },
          { icon: Award, label: "Lennox Authorized Dealer" },
        ]}
        aside={
          <nav aria-label="Find help by problem" className="rounded-2xl border border-ink-border bg-white/5 p-3 backdrop-blur">
            <p className="px-4 pt-3 pb-2 text-sm font-semibold tracking-wider text-brand-light uppercase">
              What&apos;s going on?
            </p>
            <ul>
              {problems.map(({ icon: Icon, label, href }) => (
                <li key={href}>
                  <Link href={href} className="group flex items-center gap-4 rounded-xl px-4 py-3 transition-colors hover:bg-white/10">
                    <Icon className="size-5 text-brand-light" />
                    <span className="flex-1 font-medium">{label}</span>
                    <ArrowRight className="size-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={emergencyHref}
              className="mt-2 flex items-center gap-3 rounded-xl bg-brand px-4 py-3 font-semibold transition-colors hover:bg-brand-hover"
            >
              <Siren className="size-5" /> It&apos;s an emergency
              <ArrowRight className="ml-auto size-4" />
            </Link>
          </nav>
        }
      />
      <Services />
      <Perks />
      <Review />
    </>
  );
}

/* Services: every residential page as a card grid, first one featured. */
function Services() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading eyebrow="Home services" title="Everything your home runs on." />
      </Reveal>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {residentialNav.items.map(({ title, href, description, icon: Icon }, i) => (
          <Reveal
            as="li"
            key={href}
            delay={0.04 * i}
            className={cn("flex", i === 0 && "sm:col-span-2 lg:row-span-2")}
          >
            <Link
              href={href}
              className={cn(
                "group flex flex-1 flex-col rounded-2xl border p-6 transition-colors hover:border-brand/40",
                i === 0 ? "bg-brand-subtle sm:p-10" : "bg-card hover:bg-brand-subtle",
              )}
            >
              {Icon && <Icon className={cn("text-brand", i === 0 ? "size-10" : "size-7")} />}
              <span className={cn("mt-5 block font-bold", i === 0 ? "text-3xl sm:text-4xl" : "text-xl")}>
                {title}
              </span>
              <span className={cn("mt-1 block flex-1 text-muted-foreground", i === 0 && "text-lg")}>
                {description}
              </span>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* Perks: the things that make a new system easier, on a dark band. */
const perks = [
  { icon: ClipboardList, title: "Free estimates", body: "On new heating and cooling systems.", href: estimateHref },
  { icon: FileCheck2, title: "Rebate paperwork", body: "We find qualifying equipment and fill out the forms.", href: "/financing#rebates" },
  { icon: Percent, title: "Financing", body: "Spread the cost of a new system over time.", href: "/financing" },
  { icon: CalendarCheck, title: "Maintenance plans", body: "Keep it efficient and catch problems early.", href: "/maintenance-plans" },
];

function Perks() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-ink-border bg-ink-border sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, body, href }, i) => (
            <Reveal as="li" key={title} delay={0.05 * i} className="bg-ink">
              <Link href={href} className="group block h-full p-6 transition-colors hover:bg-white/5">
                <Icon className="size-6 text-brand-light" />
                <p className="mt-4 text-lg font-bold">{title}</p>
                <p className="mt-1 text-sm text-ink-muted">{body}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Review: the emergency-call testimonial, quoted verbatim with one cut marked. */
function Review() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <Quote className="mx-auto size-12 text-brand/30" />
        <blockquote className="mt-6 font-heading text-2xl leading-snug font-bold text-balance sm:text-3xl">
          &ldquo;They answered their phone before business hours and instantly rerouted one of
          their drivers who was headed to another project, to go to our property to look at the
          furnace that was not working. &hellip; MRI never lets us down!&rdquo;
        </blockquote>
        <div className="mt-6 flex justify-center gap-1" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, s) => (
            <Star key={s} className="size-5 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <p className="mt-2 text-sm font-semibold text-muted-foreground">Emergency furnace call</p>
        <Link
          href={estimateHref}
          className={cn(buttonVariants({ size: "lg" }), "mt-10 h-12 px-6 text-base font-semibold")}
        >
          <ClipboardList /> Request a Free Estimate
        </Link>
      </Reveal>
    </section>
  );
}
