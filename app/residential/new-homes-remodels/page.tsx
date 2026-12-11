import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bath,
  Check,
  ClipboardList,
  DraftingCompass,
  Droplets,
  FileUp,
  Flame,
  Hammer,
  Heater,
  House,
  KeyRound,
  Phone,
  SearchCheck,
  ShieldCheck,
  Thermometer,
  Warehouse,
  Waves,
  Wind,
  Wrench,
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

export const metadata: Metadata = pageMetadata("/residential/new-homes-remodels");

export default function NewHomesRemodelsPage() {
  return (
    <PageTransition>
      <JsonLd data={serviceJsonLd("/residential/new-homes-remodels")} />
      <Header />
      <ProjectTypes />
      <Timeline />
      <DecideEarly />
      <Builders />
      <Questions />
    </PageTransition>
  );
}

/* ------------------------------------------------------------------ */
/* Header: the aside is a "what's your project?" picker.               */
/* ------------------------------------------------------------------ */

const projects = [
  {
    id: "new-home",
    icon: House,
    title: "New home",
    short: "Building from the ground up",
    plumbing: ["Water and drain lines", "Fixtures throughout", "Water heater"],
    hvac: ["Furnace and central air, sized to the house", "Ductwork design", "In-floor heat options"],
  },
  {
    id: "addition",
    icon: Hammer,
    title: "Addition",
    short: "More room for your family",
    plumbing: ["Extending supply and drain lines", "New bathroom or kitchen plumbing"],
    hvac: ["Extending ductwork, or in-floor heat instead", "Checking your system can handle the extra space"],
  },
  {
    id: "basement",
    icon: Warehouse,
    title: "Basement finish",
    short: "Turning storage into living space",
    plumbing: ["Basement bathroom or wet bar", "Relocating lines and valves"],
    hvac: ["Heat and cooling for the new rooms", "In-floor heat for cold slabs", "Humidity control"],
  },
  {
    id: "remodel",
    icon: Bath,
    title: "Bath or kitchen remodel",
    short: "Updating the rooms you use most",
    plumbing: ["Moving or adding fixtures", "Kohler, Moen and Delta fixtures", "Shower valves and drains"],
    hvac: ["Moving or adding registers", "Warm tile with in-floor heat"],
  },
];

function Header() {
  return (
    <PageHeader
      crumbs={[
        { title: "Home", href: "/" },
        { title: "Residential", href: "/residential" },
      ]}
      current="New Homes & Remodels"
      eyebrow="New homes & remodels"
      icon={DraftingCompass}
      title="Plumbing and HVAC, planned in from the start."
      description="Building a new home, adding on or remodeling? MRI handles the plumbing, heating and cooling as one team, working with you or your builder from plans to final walkthrough."
      actions={[
        { label: "Get a Free Estimate", href: estimateHref, icon: ClipboardList },
        { label: `Call ${company.phone}`, href: company.phoneHref, icon: Phone, variant: "outline" },
      ]}
      points={[
        { icon: ShieldCheck, label: "Licensed, Bonded & Insured" },
        { icon: Wrench, label: "Plumbing + HVAC under one roof" },
      ]}
      aside={
        <nav
          aria-label="Project types"
          className="rounded-2xl border border-ink-border bg-white/5 p-3 backdrop-blur"
        >
          <p className="px-4 pt-3 pb-2 text-sm font-semibold tracking-wider text-brand-light uppercase">
            What are you planning?
          </p>
          <ul>
            {projects.map(({ id, icon: Icon, title, short }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="group flex items-center gap-4 rounded-xl px-4 py-3.5 transition-colors hover:bg-white/10"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Icon className="size-5 text-brand-light" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold">{title}</span>
                    <span className="text-sm text-ink-muted">{short}</span>
                  </span>
                  <ArrowRight className="size-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink-foreground" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* Project types: one card each, plumbing and HVAC split inside.        */
/* ------------------------------------------------------------------ */

function ProjectTypes() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Projects we handle"
          title="One contractor for everything behind the walls."
          description="Plumbing and HVAC have to fit around each other. With one team doing both, they're planned together, so nothing gets in the other's way."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {projects.map(({ id, icon: Icon, title, short, plumbing, hvac }, i) => (
          <Reveal key={id} delay={0.05 * i} className="flex">
            <article
              id={id}
              className="flex flex-1 scroll-mt-28 flex-col overflow-hidden rounded-2xl border"
            >
              <div className="flex items-center gap-4 border-b bg-muted/50 p-6">
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="text-sm text-muted-foreground">{short}</p>
                </div>
              </div>
              <div className="grid flex-1 sm:grid-cols-2 sm:divide-x">
                {[
                  { label: "Plumbing", icon: Droplets, items: plumbing },
                  { label: "Heating & cooling", icon: Flame, items: hvac },
                ].map((col) => (
                  <div key={col.label} className="p-6">
                    <p className="flex items-center gap-2 text-sm font-semibold tracking-wider text-brand uppercase">
                      <col.icon className="size-4" /> {col.label}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {col.items.map((item) => (
                        <li key={item} className="flex gap-2.5 text-muted-foreground">
                          <Check className="mt-0.5 size-4 shrink-0 text-foreground/50" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Timeline: vertical, alternating sides of a center line.              */
/* ------------------------------------------------------------------ */

// TODO(MRI): confirm MRI handles permits/inspections for its work (also in the FAQ below).
const phases = [
  {
    icon: ClipboardList,
    title: "Plans & free estimate",
    body: "We review your plans or walk the space with you, then give you a free estimate for the plumbing and HVAC.",
  },
  {
    icon: DraftingCompass,
    title: "System design",
    body: "We size the heating and cooling for the space, lay out ductwork and plumbing, and help you choose fixtures and equipment.",
  },
  {
    icon: Wrench,
    title: "Rough-in",
    body: "Before the walls close up, we run the water lines, drains, gas lines and ductwork, plus in-floor heat tubing if you're adding it.",
  },
  {
    icon: SearchCheck,
    title: "Inspection",
    body: "We schedule and meet the required inspections so the project keeps moving.",
  },
  {
    icon: Bath,
    title: "Trim-out",
    body: "After drywall and flooring, we set fixtures, install the furnace, A/C and water heater, and connect everything.",
  },
  {
    icon: KeyRound,
    title: "Start-up & walkthrough",
    body: "We fire up and test every system, then walk you through how it all works, from the thermostat to the shut-off valves.",
  },
];

function Timeline() {
  return (
    <section className="bg-muted/60">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title="From blueprints to the final walkthrough."
          />
        </Reveal>

        <ol className="relative mt-14">
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-6 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2"
          />
          {phases.map(({ icon: Icon, title, body }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={0.05 * i}
              className="relative grid grid-cols-[3rem_1fr] gap-5 pb-10 last:pb-0 md:grid-cols-[1fr_3rem_1fr] md:gap-8"
            >
              <div
                className={cn(
                  "hidden md:block",
                  "md:row-start-1",
                  i % 2 === 0 ? "md:col-start-1" : "md:col-start-3",
                )}
              >
                <PhaseCard index={i} title={title} body={body} align={i % 2 === 0 ? "right" : "left"} />
              </div>
              <span className="relative z-10 flex size-12 items-center justify-center rounded-full bg-brand text-brand-foreground ring-8 ring-muted md:col-start-2 md:row-start-1">
                <Icon className="size-5" />
              </span>
              <div className="md:hidden">
                <PhaseCard index={i} title={title} body={body} align="left" />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function PhaseCard({
  index,
  title,
  body,
  align,
}: {
  index: number;
  title: string;
  body: string;
  align: "left" | "right";
}) {
  return (
    <div className={cn("rounded-2xl bg-background p-6 shadow-sm", align === "right" && "md:text-right")}>
      <p className="text-xs font-bold tracking-wider text-brand uppercase">Step {index + 1}</p>
      <h3 className="mt-1 text-lg font-bold">{title}</h3>
      <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Decide early: upgrades that are easiest before the walls close.      */
/* ------------------------------------------------------------------ */

const upgrades = [
  {
    icon: Waves,
    title: "In-floor heat",
    body: "Tubing goes in before the floor does.",
    href: "/residential/radiant-heating",
  },
  {
    icon: Thermometer,
    title: "Zoning & smart thermostats",
    body: "Separate temperatures for different floors.",
    href: "/residential/heating",
  },
  {
    icon: Wind,
    title: "Air quality",
    body: "Filtration and humidity built into the system.",
    href: "/residential/indoor-air-quality",
  },
  {
    icon: Heater,
    title: "Water heater",
    body: "The right size and type for your household.",
    href: "/residential/water-heaters",
  },
  {
    icon: Bath,
    title: "Fixtures",
    body: "Kohler, Moen and Delta, chosen before rough-in.",
    href: "/residential/plumbing",
  },
  {
    icon: Droplets,
    title: "Extra water lines",
    body: "Future bathroom, wet bar or outdoor spigot.",
    href: "/residential/plumbing",
  },
];

function DecideEarly() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Decide early"
            title="Easy now. Expensive later."
            description="Once the drywall goes up, some upgrades get a lot harder. These are worth deciding before rough-in."
          />
        </Reveal>
        <ul className="grid gap-3 sm:grid-cols-2">
          {upgrades.map(({ icon: Icon, title, body, href }, i) => (
            <Reveal as="li" key={title} delay={0.04 * i} className="flex">
              <Link
                href={href}
                className="group flex flex-1 items-start gap-4 rounded-xl border border-dashed p-5 transition-colors hover:border-solid hover:border-brand/40 hover:bg-brand-subtle"
              >
                <Icon className="mt-0.5 size-6 shrink-0 text-brand" />
                <span className="flex-1">
                  <span className="block font-bold">{title}</span>
                  <span className="text-sm text-muted-foreground">{body}</span>
                </span>
                <ArrowRight className="mt-1 size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Builders: dark band pointing contractors to the bid flow.            */
/* ------------------------------------------------------------------ */

function Builders() {
  return (
    <section className="bg-ink text-ink-foreground">
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center lg:px-8 lg:py-20">
        <div className="flex-1">
          <p className="text-sm font-semibold tracking-wider text-brand-light uppercase">
            Builders &amp; general contractors
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Building for a client?</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-muted">
            We partner with builders and general contractors on new homes and remodels, with
            clear communication and work that keeps your schedule on track. Send us your plans
            for a bid.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/commercial/request-a-bid"
            className={cn(buttonVariants({ size: "lg" }), "h-12 px-6 text-base font-semibold")}
          >
            <FileUp /> Request a Bid
          </Link>
          <Link
            href="/commercial"
            className={cn(
              buttonVariants({ variant: "ghost", size: "lg" }),
              "h-12 border border-ink-border px-6 text-base font-semibold text-ink-foreground hover:bg-white/10 hover:text-ink-foreground",
            )}
          >
            Commercial work <ArrowRight />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ: grid of open answers inside a bordered panel.                   */
/* ------------------------------------------------------------------ */

const faqs: Faq[] = [
  {
    question: "Do you give free estimates on new homes and remodels?",
    answer:
      "Yes. Whether you're building a new home or remodeling, we'll review your plans or look at the space and give you a free estimate.",
  },
  {
    question: "Do you work directly with homeowners or only with builders?",
    answer:
      "Both. We work directly with homeowners on remodels and additions, and partner with builders and general contractors on new construction.",
  },
  {
    question: "When should I bring you into my project?",
    answer:
      "As early as possible, ideally while the plans are being drawn. Planning the plumbing and HVAC early avoids costly changes and makes upgrades like in-floor heat much easier.",
  },
  {
    question: "Do you handle permits and inspections?",
    answer:
      "We schedule and meet the plumbing and mechanical inspections for our work so your project keeps moving.",
  },
  {
    question: "Can my existing furnace handle an addition or finished basement?",
    answer:
      "Sometimes. It depends on the size of your current system and the new space. We'll check whether it can keep up, or recommend options like extending ductwork, adding a zone or using in-floor heat.",
  },
  {
    question: "Can I choose my own fixtures?",
    answer:
      "Yes. We install Kohler, Moen and Delta fixtures and can help you choose. Just make your selections before rough-in so the valves and drains go in the right places.",
  },
];

function Questions() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <div className="rounded-3xl border bg-muted/40 p-8 sm:p-12">
          <SectionHeading eyebrow="FAQ" title="Planning questions, answered." />
          <FaqList faqs={faqs} layout="grid" className="mt-10" />
        </div>
      </Reveal>
    </section>
  );
}
