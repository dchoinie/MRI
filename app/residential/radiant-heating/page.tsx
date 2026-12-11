import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Bath,
  Car,
  ClipboardList,
  CookingPot,
  Fan,
  Footprints,
  Hammer,
  House,
  Layers,
  ShieldCheck,
  Sparkles,
  VolumeX,
  Warehouse,
  Waves,
  Wind,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { type Faq, FaqList } from "@/components/services/faq-list";
import { company, estimateHref } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/site/json-ld";
import { PageTransition } from "@/components/site/page-transition";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/residential/radiant-heating");

// TODO(MRI): confirm radiant services offered, e.g. retrofits, garages, snow melt (content question 5).
export default function RadiantHeatingPage() {
  return (
    <PageTransition>
      <JsonLd data={serviceJsonLd("/residential/radiant-heating")} />
      <Header />
      <HowItFeels />
      <WhereItWorks />
      <Uponor />
      <Timing />
      <Questions />
    </PageTransition>
  );
}

/* ------------------------------------------------------------------ */
/* Header: the aside is a cutaway diagram of a heated floor.           */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <PageHeader
      crumbs={[
        { title: "Home", href: "/" },
        { title: "Residential", href: "/residential" },
      ]}
      current="In-Floor Heating"
      eyebrow="Radiant in-floor heat"
      icon={Waves}
      title="Warm floors. Quiet, even heat. No drafts."
      description="Radiant in-floor heating by Uponor, designed and installed by MRI for basements, bathrooms, garages and new homes across the Mankato area."
      actions={[
        { label: "Request an Estimate", href: estimateHref, icon: ClipboardList },
        { label: "How It Works", href: "#how", icon: ArrowDown, variant: "outline" },
      ]}
      points={[
        { icon: ShieldCheck, label: "Licensed, Bonded & Insured" },
        { icon: Layers, label: "Uponor PEX systems" },
      ]}
      aside={<FloorDiagram />}
    />
  );
}

/** Decorative cutaway: floor covering over PEX loops in a slab, on insulation. */
function FloorDiagram() {
  const layers = [
    { label: "Floor covering", note: "Tile, stone, concrete, many woods" },
    { label: "Slab or underlayment", note: "Stores and spreads the heat" },
    { label: "PEX tubing", note: "Warm water circulates in loops" },
    { label: "Insulation", note: "Sends the heat up, not down" },
  ];

  return (
    <figure className="rounded-2xl border border-ink-border bg-white/5 p-6 backdrop-blur sm:p-8">
      <svg
        viewBox="0 0 400 190"
        className="w-full"
        role="img"
        aria-label="Cutaway of a radiant floor: floor covering, slab with PEX tubing loops, and insulation"
      >
        <defs>
          <linearGradient id="heat" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="var(--brand)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Rising heat */}
        <rect x="0" y="0" width="400" height="60" fill="url(#heat)" />
        {[60, 140, 220, 300].map((x) => (
          <path
            key={x}
            d={`M${x} 52 q 8 -10 0 -20 q -8 -10 0 -20`}
            fill="none"
            stroke="var(--brand-light)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.8"
          />
        ))}
        {/* Floor covering */}
        <rect x="0" y="60" width="400" height="16" rx="3" fill="oklch(0.86 0.02 70)" />
        {/* Slab */}
        <rect x="0" y="80" width="400" height="56" rx="3" fill="oklch(0.55 0.005 84)" />
        {/* PEX loops (cross-section circles) */}
        {Array.from({ length: 10 }).map((_, i) => (
          <circle
            key={i}
            cx={20 + i * 40}
            cy="110"
            r="8"
            fill="var(--brand)"
            stroke="oklch(1 0 0 / 70%)"
            strokeWidth="2.5"
          />
        ))}
        {/* Insulation */}
        <rect x="0" y="140" width="400" height="22" rx="3" fill="oklch(0.85 0.09 95)" />
        {Array.from({ length: 20 }).map((_, i) => (
          <path
            key={i}
            d={`M${i * 20} 162 l 10 -22 l 10 22`}
            fill="none"
            stroke="oklch(0.7 0.1 85)"
            strokeWidth="1.5"
          />
        ))}
        {/* Ground */}
        <rect x="0" y="166" width="400" height="24" rx="3" fill="oklch(0.4 0.02 60)" opacity="0.6" />
      </svg>
      <figcaption>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2">
          {layers.map((layer, i) => (
            <li key={layer.label} className="flex gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold">
                {i + 1}
              </span>
              <span>
                <span className="block text-sm font-semibold">{layer.label}</span>
                <span className="block text-xs text-ink-muted">{layer.note}</span>
              </span>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* How it feels: forced air vs radiant, as two heat-map rooms.         */
/* ------------------------------------------------------------------ */

const benefits = [
  { icon: VolumeX, title: "Silent", body: "No blower kicking on and off." },
  { icon: Wind, title: "No drafts", body: "No air blowing dust around the room." },
  { icon: Footprints, title: "Warm floors", body: "Comfortable underfoot, even on tile." },
  { icon: Sparkles, title: "Nothing to see", body: "No vents, registers or radiators." },
];

function HowItFeels() {
  return (
    <section id="how" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title="Heat that starts at your feet."
          description="Warm water flows through PEX tubing under the floor. The floor warms gently and radiates heat up into the room, so the warmth is where you are, not up by the ceiling."
        />
      </Reveal>

      <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">
        {[
          {
            title: "Forced air",
            caption: "Warm air rises to the ceiling. Floors stay cool.",
            gradient: "bg-linear-to-b from-brand/70 via-brand/25 to-sky-200/60",
            icon: Fan,
            muted: true,
          },
          {
            title: "Radiant floor",
            caption: "Heat rises from the floor. Warmest where you stand.",
            gradient: "bg-linear-to-t from-brand/70 via-brand/30 to-brand/5",
            icon: Waves,
          },
        ].map((room, i) => (
          <Reveal key={room.title} delay={0.1 * i}>
            <figure>
              <div
                className={cn(
                  "relative flex aspect-4/3 items-end justify-center overflow-hidden rounded-2xl border-4",
                  room.muted ? "border-muted" : "border-brand",
                  room.gradient,
                )}
              >
                {/* A simple person silhouette for scale */}
                <svg viewBox="0 0 40 100" className="h-3/5 fill-ink/80" aria-hidden>
                  <circle cx="20" cy="12" r="10" />
                  <rect x="8" y="26" width="24" height="40" rx="10" />
                  <rect x="10" y="60" width="8" height="40" rx="4" />
                  <rect x="22" y="60" width="8" height="40" rx="4" />
                </svg>
                <span className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-background/90 px-3 py-1 text-sm font-semibold">
                  <room.icon className="size-4 text-brand" /> {room.title}
                </span>
              </div>
              <figcaption className="mt-3 text-center text-muted-foreground">{room.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(({ icon: Icon, title, body }, i) => (
          <Reveal as="li" key={title} delay={0.05 * i} className="bg-background p-6">
            <Icon className="size-6 text-brand" />
            <p className="mt-4 font-heading text-xl font-bold">{title}</p>
            <p className="mt-1 text-muted-foreground">{body}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Where it works: icon list on a muted band.                           */
/* ------------------------------------------------------------------ */

const places = [
  { icon: Warehouse, title: "Basements", body: "Turns a cold concrete floor into living space you'll actually use." },
  { icon: Bath, title: "Bathrooms", body: "Warm tile on winter mornings, and floors that dry faster." },
  { icon: CookingPot, title: "Kitchens", body: "Comfortable underfoot where you stand the longest." },
  { icon: Car, title: "Garages & shops", body: "Melts off snow and keeps a workspace usable all winter." },
  { icon: House, title: "New homes", body: "Whole-house radiant heat, designed in from the start." },
  { icon: Hammer, title: "Additions & remodels", body: "Heat a new space without extending ductwork." },
];

function WhereItWorks() {
  return (
    <section className="bg-muted/60">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Where it works best"
            title="Made for Minnesota's coldest floors."
            description="Radiant heat shines anywhere floors are hard and cold, or where ductwork is hard to run."
          />
        </Reveal>
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {places.map(({ icon: Icon, title, body }, i) => (
            <Reveal as="li" key={title} delay={0.04 * i} className="flex gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-background text-brand shadow-sm">
                <Icon className="size-5" />
              </span>
              <span>
                <span className="block text-lg font-bold">{title}</span>
                <span className="mt-1 block leading-relaxed text-muted-foreground">{body}</span>
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Uponor: dark brand statement with the PEX tie-in to plumbing.        */
/* ------------------------------------------------------------------ */

function Uponor() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <svg
        aria-hidden
        viewBox="0 0 600 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d={`M0 ${20 + i * 22} C 150 ${i * 22}, 450 ${40 + i * 22}, 600 ${20 + i * 22}`}
            fill="none"
            stroke="white"
            strokeWidth="6"
          />
        ))}
      </svg>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-8 lg:py-28">
        <Reveal>
          <p className="text-sm font-semibold tracking-wider text-brand-light uppercase">
            The system we install
          </p>
          {/* Swap the wordmark for the official Uponor logo later (content plan §4). */}
          <p className="mt-4 font-heading text-6xl font-extrabold tracking-tight sm:text-7xl">
            Uponor
          </p>
          <p className="mt-2 text-ink-muted">Formerly Wirsbo</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xl leading-relaxed sm:text-2xl">
            Uponor makes in-floor heating systems and PEX plumbing systems, the flexible
            tubing at the heart of a radiant floor.
          </p>
          <p className="mt-5 leading-relaxed text-ink-muted">
            The same PEX tubing is used for home water lines, so the crew that installs
            your radiant floor knows your plumbing too.
          </p>
          <Link
            href="/residential/plumbing"
            className="mt-6 inline-flex items-center gap-1 font-semibold text-brand-light hover:underline"
          >
            Plumbing services <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Timing: the best time to add it, as a split callout.                 */
/* ------------------------------------------------------------------ */

function Timing() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <div className="grid overflow-hidden rounded-3xl border md:grid-cols-2">
          <div className="bg-brand p-8 text-brand-foreground sm:p-12">
            <p className="text-sm font-semibold tracking-wider uppercase opacity-85">Good to know</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              The best time to add radiant heat is before the floor goes in.
            </h2>
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Because the tubing sits in or under the floor, radiant heat is easiest to add
              while you&apos;re building, finishing a basement, pouring a garage slab or
              remodeling a bathroom. Bring us in early and we&apos;ll plan it with your
              builder.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={estimateHref}
                className={cn(buttonVariants({ size: "lg" }), "h-12 px-6 text-base font-semibold")}
              >
                <ClipboardList /> Request an Estimate
              </Link>
              <Link
                href="/residential/new-homes-remodels"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 px-6 text-base font-semibold",
                )}
              >
                New homes &amp; remodels <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ: accordion beside a phone prompt.                                */
/* ------------------------------------------------------------------ */

const faqs: Faq[] = [
  {
    question: "How does in-floor radiant heating work?",
    answer:
      "Warm water from a boiler or water heater circulates through loops of PEX tubing in or under the floor. The floor warms up and radiates heat evenly into the room.",
  },
  {
    question: "Can radiant heat be added to an existing home?",
    answer:
      "Often, yes, especially during a basement finish, bathroom remodel or flooring replacement. It's simplest when the floor is already being replaced. We'll look at your space and tell you what's practical.",
  },
  {
    question: "What kinds of flooring work with radiant heat?",
    answer:
      "Tile, stone and concrete work best because they hold and spread heat well. Many wood, laminate and vinyl floors work too when installed with the right materials. Thick carpet and pad slow the heat down.",
  },
  {
    question: "Is radiant floor heating efficient?",
    answer:
      "Radiant heat warms the people and objects in a room directly, so many homeowners feel comfortable at a lower thermostat setting. It also avoids the heat lost through leaky ductwork.",
  },
  {
    question: "Can I heat my garage or shop with in-floor heat?",
    answer:
      "Yes. Radiant tubing in a garage or shop slab keeps the space comfortable and helps melt off snow from vehicles. It's easiest to plan before the slab is poured.",
  },
  {
    question: "Does radiant heat also cool my home?",
    answer:
      "No. Radiant floors heat only, so homes that want air conditioning pair them with a central air or ductless system.",
  },
];

function Questions() {
  return (
    <section className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[2fr_1fr] lg:gap-20 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="In-floor heating questions." />
          <FaqList faqs={faqs} className="mt-10" />
        </Reveal>
        <Reveal delay={0.1} className="lg:pt-24">
          <div className="rounded-2xl border bg-background p-8 lg:sticky lg:top-28">
            <Waves className="size-8 text-brand" />
            <p className="mt-5 text-xl font-bold">Planning a project?</p>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Tell us about your space and we&apos;ll help you decide whether radiant heat is a
              good fit.
            </p>
            <a
              href={company.phoneHref}
              className="mt-5 block font-heading text-2xl font-extrabold hover:text-brand"
            >
              {company.phone}
            </a>
            <p className="mt-1 text-sm text-muted-foreground">{company.hours}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
