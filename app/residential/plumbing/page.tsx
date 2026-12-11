import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Bath,
  ClipboardList,
  CookingPot,
  Droplets,
  Flame,
  Heater,
  House,
  Phone,
  Quote,
  ShieldCheck,
  Siren,
  Star,
  WashingMachine,
  Waves,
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

export const metadata: Metadata = pageMetadata("/residential/plumbing");

export default function PlumbingPage() {
  return (
    <PageTransition>
      <JsonLd data={serviceJsonLd("/residential/plumbing")} />
      <Header />
      <Rooms />
      <Repairs />
      <Fixtures />
      <ShutOff />
      <ProofAndRelated />
      <Questions />
    </PageTransition>
  );
}

/* ------------------------------------------------------------------ */
/* Header: no photo; an emergency panel sits where the photo would.    */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <PageHeader
      crumbs={[
        { title: "Home", href: "/" },
        { title: "Residential", href: "/residential" },
      ]}
      current="Plumbing"
      eyebrow="Residential plumbing"
      icon={Droplets}
      title="Plumbing repairs and upgrades for every room in your home."
      description="From a dripping faucet to a new bathroom, our licensed plumbers do the job right, keep you in the loop and leave your home the way they found it."
      actions={[
        { label: "Request Plumbing Service", href: estimateHref, icon: ClipboardList },
        {
          label: "What We Fix",
          href: "#rooms",
          icon: ArrowDown,
          variant: "outline",
        },
      ]}
      points={[
        { icon: ShieldCheck, label: "Licensed, Bonded & Insured" },
        { icon: Star, label: "Kohler, Moen & Delta fixtures" },
      ]}
      aside={
        <div className="rounded-2xl border border-ink-border bg-white/5 p-6 backdrop-blur sm:p-8">
          <p className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 text-sm font-semibold">
            <Siren className="size-4" /> Water where it shouldn&apos;t be?
          </p>
          <ol className="mt-6 space-y-4">
            {[
              "Shut off your main water valve",
              "Turn off power or gas to the water heater",
              "Call us. We answer 24/7",
            ].map((step, i) => (
              <li key={step} className="flex items-center gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 font-heading font-bold">
                  {i + 1}
                </span>
                <span className="font-medium">{step}</span>
              </li>
            ))}
          </ol>
          <a
            href={company.emergencyPhoneHref}
            className="mt-6 block font-heading text-3xl font-extrabold tracking-tight hover:text-brand-light sm:text-4xl"
          >
            {company.emergencyPhone}
          </a>
          <a
            href="#shut-off"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-light hover:underline"
          >
            Where&apos;s my shut-off valve? <ArrowDown className="size-4" />
          </a>
        </div>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* Rooms: a bento grid, one tile per part of the house.                */
/* ------------------------------------------------------------------ */

// TODO(MRI): confirm residential plumbing services (content question 5).
const rooms = [
  {
    icon: Bath,
    title: "Bathrooms",
    items: [
      "Toilet repair and replacement",
      "Showers, tubs and whirlpools",
      "Vanities, sinks and faucets",
      "Shower valves and leaks",
    ],
    className: "lg:col-span-2 lg:row-span-2 bg-brand-subtle",
    feature: true,
  },
  {
    icon: CookingPot,
    title: "Kitchen",
    items: ["Faucets and sinks", "Dishwasher hookups", "Leaks under the sink"],
    className: "bg-card",
  },
  {
    icon: WashingMachine,
    title: "Laundry & utility",
    items: ["Washer hookups", "Utility sinks", "Water heaters"],
    href: "/residential/water-heaters",
    className: "bg-card",
  },
  {
    icon: House,
    title: "Whole house",
    items: [
      "Pipe leaks and repairs",
      "PEX water lines",
      "Low water pressure",
      "Main shut-off valves",
    ],
    className: "lg:col-span-2 bg-muted/70",
  },
];

function Rooms() {
  return (
    <section
      id="rooms"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <Reveal>
        <SectionHeading
          eyebrow="What we work on"
          title="If it has a pipe, a drain or a valve, we can help."
        />
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rooms.map(({ icon: Icon, title, items, href, className, feature }, i) => (
          <Reveal
            key={title}
            delay={0.05 * i}
            className={cn("flex rounded-2xl border p-6 sm:p-8", className)}
          >
            <div className="flex flex-1 flex-col">
              <Icon className={cn("text-brand", feature ? "size-10" : "size-7")} />
              <h3
                className={cn(
                  "mt-5 font-bold",
                  feature ? "text-3xl sm:text-4xl" : "text-xl",
                )}
              >
                {title}
              </h3>
              <ul
                className={cn(
                  "mt-4 space-y-2 text-muted-foreground",
                  feature && "mt-6 space-y-3 text-lg",
                )}
              >
                {items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              {feature && (
                <Link
                  href="/residential/new-homes-remodels"
                  className="mt-auto inline-flex items-center gap-1 pt-8 font-semibold text-brand hover:underline"
                >
                  Planning a bathroom remodel? <ArrowRight className="size-4" />
                </Link>
              )}
              {href && (
                <Link
                  href={href}
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand hover:underline"
                >
                  Water heaters <ArrowRight className="size-4" />
                </Link>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Repairs: dark band with a big statement and a two-column list.       */
/* ------------------------------------------------------------------ */

const repairs = [
  "Leaky faucets and fixtures",
  "Running or clogged toilets",
  "Pipe leaks and burst pipes",
  "Frozen pipes",
  "Low water pressure",
  "Valve and fixture replacement",
];

// Common residential services MRI hasn't confirmed yet (content question 5).
const unconfirmed = ["Drain cleaning", "Sump pumps", "Water softeners", "Backflow testing"];

function Repairs() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-28">
        <Reveal>
          <p className="text-sm font-semibold tracking-wider text-brand-light uppercase">
            Repairs
          </p>
          <h2 className="mt-3 text-4xl leading-tight font-extrabold sm:text-5xl">
            Small leaks become big bills.{" "}
            <span className="text-ink-muted">Let&apos;s fix it now.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted">
            We&apos;re happy to give you an estimate on any existing plumbing repair, and
            we&apos;ll explain what we found and what it costs before we start.
          </p>
          <a
            href={company.phoneHref}
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-8 h-12 px-6 text-base font-semibold",
            )}
          >
            <Phone /> Call {company.phone}
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="grid gap-px overflow-hidden rounded-2xl bg-ink-border sm:grid-cols-2">
            {repairs.map((repair) => (
              <li key={repair} className="flex items-center gap-3 bg-ink p-5">
                <Wrench className="size-5 shrink-0 text-brand-light" />
                <span className="font-medium">{repair}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-muted">
            Also ask about:{" "}
            {unconfirmed.map((item, i) => (
              <span key={item}>
                <Tbd note="Confirm whether MRI offers this (content question 5)">{item}</Tbd>
                {i < unconfirmed.length - 1 && ", "}
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Fixtures: three typographic brand tiles.                             */
/* ------------------------------------------------------------------ */

// From the old Products page. Swap the wordmarks for official logos later (content plan §4).
const brands = [
  {
    name: "Kohler",
    body: "A full line of fixtures, faucets, valves, sinks, showers, baths, whirlpools and accessories.",
  },
  { name: "Moen", body: "Quality faucets, valves, sinks and accessories." },
  { name: "Delta", body: "Quality faucets, valves and accessories." },
];

function Fixtures() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <SectionHeading
            eyebrow="Fixtures we install"
            title="Name-brand fixtures, installed right."
            description="Upgrading a faucet, replacing a toilet or choosing everything for a new bathroom? We install the brands that last."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            href={estimateHref}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 px-6 text-base font-semibold",
            )}
          >
            Get a fixture estimate <ArrowRight />
          </Link>
        </Reveal>
      </div>

      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {brands.map((brand, i) => (
          <Reveal
            as="li"
            key={brand.name}
            delay={0.08 * i}
            className="group relative overflow-hidden rounded-2xl border bg-card p-8"
          >
            <span
              aria-hidden
              className="absolute -right-4 -bottom-8 font-heading text-[7rem] leading-none font-extrabold text-muted/80 transition-colors group-hover:text-brand-subtle"
            >
              {brand.name.charAt(0)}
            </span>
            <p className="relative font-heading text-3xl font-extrabold">{brand.name}</p>
            <p className="relative mt-3 max-w-[16rem] leading-relaxed text-muted-foreground">
              {brand.body}
            </p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Shut-off guide: what to do in a water emergency.                     */
/* ------------------------------------------------------------------ */

const shutOffSteps = [
  {
    title: "Find the main shut-off",
    body: "Usually in the basement or utility room where the water line enters the house, often near the water meter.",
  },
  {
    title: "Turn it clockwise",
    body: "Turn the handle clockwise until it stops, or turn a lever a quarter-turn so it sits across the pipe.",
  },
  {
    title: "Shut off the water heater",
    body: "Turn the gas valve to Off or Pilot, or switch off the breaker for an electric heater.",
  },
  {
    title: "Drain the lines and call",
    body: "Open a faucet on the lowest floor to drain the pipes, move valuables away from the water, then call us.",
  },
];

function ShutOff() {
  return (
    <section id="shut-off" className="scroll-mt-24 bg-brand-subtle">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Burst pipe or major leak?"
            title="Stop the water first."
            description="Knowing where your main shut-off valve is can save thousands in water damage. Find yours today, before you need it."
          />
        </Reveal>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {shutOffSteps.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={0.06 * i}
              className="rounded-2xl bg-background p-6 shadow-sm"
            >
              <span className="font-heading text-5xl font-extrabold text-brand">
                {i + 1}
              </span>
              <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1} className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <a
            href={company.emergencyPhoneHref}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 px-6 text-base font-semibold",
            )}
          >
            <Phone /> 24/7: {company.emergencyPhone}
          </a>
          <p className="text-sm text-muted-foreground">
            Can&apos;t find the valve or it won&apos;t turn? Call us and we&apos;ll talk you
            through it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Proof + related services, side by side.                              */
/* ------------------------------------------------------------------ */

const related = [
  {
    icon: Heater,
    title: "Water heaters",
    body: "Repair and replacement from A.O. Smith and State",
    href: "/residential/water-heaters",
  },
  {
    icon: Waves,
    title: "In-floor heating",
    body: "Radiant heat by Uponor",
    href: "/residential/radiant-heating",
  },
  {
    icon: House,
    title: "New homes & remodels",
    body: "Plumbing for builds, additions and remodels",
    href: "/residential/new-homes-remodels",
  },
  {
    icon: Flame,
    title: "Heating",
    body: "Furnaces, heat pumps and boilers",
    href: "/residential/heating",
  },
];

function ProofAndRelated() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-28">
      <Reveal>
        <figure className="flex h-full flex-col justify-center">
          <Quote className="size-12 text-brand/30" />
          <blockquote className="mt-4 font-heading text-2xl leading-snug font-bold sm:text-3xl">
            &ldquo;Timely and extremely precise service. Very personable and helpful
            employees. Feels as if you are their only customer!&rdquo;
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3">
            <span className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="size-4 fill-amber-400 text-amber-400" />
              ))}
            </span>
            <span className="text-sm font-semibold text-muted-foreground">
              Homeowner, boiler fitting repair
            </span>
          </figcaption>
        </figure>
      </Reveal>

      <Reveal delay={0.1}>
        <h2 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
          Related services
        </h2>
        <ul className="mt-4 divide-y border-y">
          {related.map(({ icon: Icon, title, body, href }) => (
            <li key={href}>
              <Link href={href} className="group flex items-center gap-4 py-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-subtle text-brand">
                  <Icon className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-bold group-hover:text-brand">{title}</span>
                  <span className="text-sm text-muted-foreground">{body}</span>
                </span>
                <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand" />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ: every answer open, two columns.                                 */
/* ------------------------------------------------------------------ */

const faqs: Faq[] = [
  {
    question: "Can I get an estimate on plumbing work?",
    answer:
      "Yes. We're happy to give you an estimate on plumbing repairs, fixture upgrades and remodel plumbing. Call us or request service online.",
  },
  {
    question: "What should I do if a pipe bursts?",
    answer:
      "Shut off your main water valve right away, turn off the water heater, and open a faucet on the lowest floor to drain the lines. Then call us. We offer 24/7 emergency service.",
  },
  {
    question: "Which fixture brands do you install?",
    answer:
      "We install Kohler, Moen and Delta faucets, fixtures and valves, along with sinks, showers, tubs and accessories.",
  },
  {
    question: "How can I keep my pipes from freezing?",
    answer:
      "Keep your thermostat at 55°F or higher, even when you're away. Disconnect garden hoses before winter, insulate pipes in unheated spaces, and open cabinet doors under sinks on outside walls during a cold snap.",
  },
  {
    question: "Do you do plumbing for bathroom and kitchen remodels?",
    answer:
      "Yes. We handle plumbing for remodels, additions and new homes, from roughing in the lines to setting the final fixtures.",
  },
  {
    question: "Are your plumbers licensed?",
    answer:
      "Yes. MRI is licensed, bonded and insured, and our team completes continuing education every year.",
  },
];

function Questions() {
  return (
    <section className="border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="FAQ" title="Plumbing questions, answered." />
          <a
            href={company.phoneHref}
            className="inline-flex items-center gap-2 font-semibold text-brand hover:underline"
          >
            <Phone className="size-4" /> More questions? {company.phone}
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <FaqList faqs={faqs} layout="grid" className="mt-12" />
        </Reveal>
      </div>
    </section>
  );
}
