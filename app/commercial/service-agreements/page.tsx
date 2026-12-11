import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  CalendarCheck,
  Check,
  ClipboardCheck,
  ClipboardList,
  FileText,
  Gauge,
  House,
  Minus,
  Phone,
  Quote,
  ShieldCheck,
  Siren,
  Star,
  Timer,
  TrendingDown,
  X,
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

export const metadata: Metadata = pageMetadata("/commercial/service-agreements");

// TODO(MRI): everything about plan contents, visit frequency and perks needs confirming (content question 14).
export default function ServiceAgreementsPage() {
  return (
    <PageTransition>
      <JsonLd data={serviceJsonLd("/commercial/service-agreements")} />
      <Header />
      <TwoPaths />
      <Coverage />
      <HowItStarts />
      <Benefits />
      <Testimonial />
      <Questions />
    </PageTransition>
  );
}

/* ------------------------------------------------------------------ */
/* Header: commercial variant with a yearly service ring as the aside.  */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <PageHeader
      variant="commercial"
      crumbs={[
        { title: "Home", href: "/" },
        { title: "Commercial", href: "/commercial" },
      ]}
      current="Service Agreements"
      eyebrow="Service agreements"
      icon={ClipboardCheck}
      title="Preventive maintenance that keeps your building open."
      description="A routine service agreement keeps your heating, cooling and plumbing at peak efficiency, catches small problems before they shut you down, and gives you one number to call when something does go wrong."
      actions={[
        { label: "Request a Quote", href: estimateHref, icon: ClipboardList },
        { label: "What's Covered", href: "#coverage", icon: ClipboardCheck, variant: "outline" },
      ]}
      stats={[
        { value: "HVAC + plumbing", label: "Coverage" },
        { value: "24/7", label: "Emergency service" },
        { value: "Lennox", label: "Authorized dealer" },
        { value: company.clientsServed, label: "Commercial clients" },
      ]}
      aside={<ServiceRing />}
    />
  );
}

/** A year split into four seasonal visits around a ring. Illustrative schedule. */
function ServiceRing() {
  const quarters = [
    { label: "Q1", title: "Mid-winter heating check" },
    { label: "Q2", title: "Cooling start-up" },
    { label: "Q3", title: "Mid-summer cooling check" },
    { label: "Q4", title: "Heating start-up" },
  ];
  const cx = 110;
  const cy = 110;
  const r = 84;
  const arc = (i: number) => {
    const a0 = (Math.PI / 2) * i - Math.PI / 2 + 0.06;
    const a1 = (Math.PI / 2) * (i + 1) - Math.PI / 2 - 0.06;
    const p = (a: number) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
    return `M ${p(a0)} A ${r} ${r} 0 0 1 ${p(a1)}`;
  };

  return (
    <div className="border border-ink-border bg-ink/80 p-6 font-mono backdrop-blur">
      <div className="flex items-center justify-between text-xs tracking-widest uppercase">
        <span className="text-ink-muted">Typical schedule</span>
        <span className="text-brand-light">
          <Tbd note="Visit frequency (content question 14)">4 visits / yr</Tbd>
        </span>
      </div>
      <div className="mt-4 grid items-center gap-6 sm:grid-cols-[180px_1fr]">
        <svg viewBox="0 0 220 220" className="mx-auto w-44 sm:w-full" aria-hidden>
          {quarters.map((q, i) => (
            <path
              key={q.label}
              d={arc(i)}
              fill="none"
              stroke={i % 2 === 0 ? "var(--brand)" : "oklch(1 0 0 / 35%)"}
              strokeWidth="22"
            />
          ))}
          {quarters.map((q, i) => {
            const a = (Math.PI / 2) * i - Math.PI / 4;
            return (
              <text
                key={q.label}
                x={cx + r * Math.cos(a)}
                y={cy + r * Math.sin(a) + 4}
                textAnchor="middle"
                className="fill-white text-[11px] font-bold"
              >
                {q.label}
              </text>
            );
          })}
          <text x={cx} y={cy - 2} textAnchor="middle" className="fill-white font-heading text-[26px] font-extrabold">
            12
          </text>
          <text x={cx} y={cy + 18} textAnchor="middle" className="fill-[var(--ink-muted)] text-[10px] tracking-widest">
            MONTHS
          </text>
        </svg>
        <ol className="space-y-3 text-sm">
          {quarters.map((q, i) => (
            <li key={q.label} className="flex items-center gap-3">
              <span
                className={cn(
                  "w-8 shrink-0 py-0.5 text-center text-xs font-bold",
                  i % 2 === 0 ? "bg-brand text-brand-foreground" : "bg-white/20",
                )}
              >
                {q.label}
              </span>
              <span className="font-sans text-ink-foreground">{q.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Two paths: the same failure, with and without maintenance.           */
/* ------------------------------------------------------------------ */

const paths = [
  {
    title: "Without a plan",
    icon: X,
    tone: "muted" as const,
    steps: [
      "Filters go months without changing",
      "The coil clogs and the system strains",
      "A worn part fails on the hottest day in July",
      "Emergency call, an uncomfortable building, lost business",
    ],
  },
  {
    title: "With a service agreement",
    icon: Check,
    tone: "brand" as const,
    steps: [
      "Filters changed on schedule",
      "Coils cleaned during the spring start-up",
      "The worn part is spotted and replaced during the visit",
      "July comes and goes without a call",
    ],
  },
];

function TwoPaths() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Why maintain"
          title="Same equipment. Two very different summers."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {paths.map(({ title, icon: Icon, tone, steps }, i) => (
          <Reveal
            key={title}
            delay={0.1 * i}
            className={cn(
              "border p-8",
              tone === "brand" ? "border-brand bg-brand-subtle" : "bg-muted/40",
            )}
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex size-9 items-center justify-center",
                  tone === "brand" ? "bg-brand text-brand-foreground" : "bg-foreground/10 text-muted-foreground",
                )}
              >
                <Icon className="size-5" strokeWidth={3} />
              </span>
              <h3 className="text-xl font-bold">{title}</h3>
            </div>
            <ol className="relative mt-8 space-y-6 pl-8">
              <span
                aria-hidden
                className={cn(
                  "absolute top-2 bottom-2 left-[7px] w-0.5",
                  tone === "brand" ? "bg-brand/30" : "bg-border",
                )}
              />
              {steps.map((step, s) => (
                <li key={step} className="relative">
                  <span
                    className={cn(
                      "absolute top-1.5 -left-8 size-4 rounded-full border-2",
                      tone === "brand" ? "border-brand bg-background" : "border-muted-foreground/40 bg-background",
                      s === steps.length - 1 && (tone === "brand" ? "bg-brand" : "border-foreground/60 bg-foreground/60"),
                    )}
                  />
                  <span
                    className={cn(
                      "leading-relaxed",
                      s === steps.length - 1 ? "font-semibold" : "text-muted-foreground",
                    )}
                  >
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Coverage: a matrix of tasks by system.                               */
/* ------------------------------------------------------------------ */

const systems = ["Heating", "Cooling", "Plumbing"] as const;

const tasks: { task: string; covers: (typeof systems)[number][]; tbd?: boolean }[] = [
  { task: "Filter changes", covers: ["Heating", "Cooling"] },
  { task: "Belts, bearings and motors", covers: ["Heating", "Cooling"] },
  { task: "Burners, heat exchangers and safeties", covers: ["Heating"] },
  { task: "Coil cleaning and refrigerant checks", covers: ["Cooling"] },
  { task: "Thermostats and controls", covers: ["Heating", "Cooling"] },
  { task: "Water heater flushing and inspection", covers: ["Plumbing"] },
  { task: "Fixtures, valves and visible piping", covers: ["Plumbing"] },
  { task: "Backflow testing", covers: ["Plumbing"], tbd: true },
];

function Coverage() {
  return (
    <section id="coverage" className="scroll-mt-24 border-y bg-muted/50">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="What's covered"
            title="Heating, cooling and plumbing on one agreement."
            description="Every agreement is built around your building's equipment. These are the tasks a typical visit includes."
          />
        </Reveal>

        <Reveal delay={0.1}>
          {/* Fits a phone screen: task names wrap and the check columns narrow. */}
          <div className="mt-12 border bg-background">
            <table className="w-full text-left">
              <caption className="sr-only">Typical maintenance tasks by system</caption>
              <thead>
                <tr className="border-b bg-muted/60 font-mono text-[0.65rem] tracking-normal uppercase sm:text-xs sm:tracking-widest">
                  <th scope="col" className="px-4 py-4 font-medium text-muted-foreground sm:px-6">
                    Task
                  </th>
                  {systems.map((system) => (
                    <th key={system} scope="col" className="w-18 px-1 py-4 text-center font-medium sm:w-28 sm:px-4">
                      {system}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {tasks.map((row) => (
                  <tr key={row.task}>
                    <th scope="row" className="px-4 py-4 text-sm font-medium sm:px-6 sm:text-base">
                      {row.tbd ? (
                        <Tbd note="Confirm MRI offers this (content question 5)">{row.task}</Tbd>
                      ) : (
                        row.task
                      )}
                    </th>
                    {systems.map((system) => (
                      <td key={system} className="px-1 py-4 text-center sm:px-4">
                        {row.covers.includes(system) ? (
                          <Check className="mx-auto size-5 text-brand" strokeWidth={3} aria-label="Included" />
                        ) : (
                          <Minus className="mx-auto size-4 text-muted-foreground/40" aria-label="Not applicable" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Typical tasks. Final scope{" "}
            <Tbd note="What commercial agreements include (content question 14)">TBD</Tbd>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How it starts: four steps in a connected row.                         */
/* ------------------------------------------------------------------ */

const startSteps = [
  { icon: ClipboardList, title: "Walkthrough", body: "We tour your building and inventory every piece of equipment." },
  { icon: CalendarCheck, title: "Custom schedule", body: "Visits timed to your equipment, seasons and business hours." },
  { icon: Gauge, title: "Scheduled visits", body: "Our technicians inspect, clean, adjust and test on every visit." },
  { icon: FileText, title: "Reports & advice", body: "A record of each visit and honest recommendations for what's next." },
];

function HowItStarts() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading eyebrow="Getting started" title="Built around your building." />
      </Reveal>
      <ol className="mt-12 grid gap-4 md:grid-cols-4">
        {startSteps.map(({ icon: Icon, title, body }, i) => (
          <Reveal as="li" key={title} delay={0.06 * i} className="relative">
            <div className="h-full border bg-card p-6">
              <div className="flex items-center justify-between">
                <Icon className="size-6 text-brand" />
                <span className="font-mono text-xs text-muted-foreground">
                  STEP {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-1 leading-relaxed text-muted-foreground">{body}</p>
            </div>
            {i < startSteps.length - 1 && (
              <ArrowRight
                aria-hidden
                className="absolute top-1/2 -right-4 z-10 hidden size-5 -translate-y-1/2 rounded-full bg-background p-0.5 text-brand md:block"
              />
            )}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Benefits: what an agreement gets you, unconfirmed perks flagged.      */
/* ------------------------------------------------------------------ */

const benefits = [
  { icon: TrendingDown, title: "Lower energy costs", body: "Clean, tuned equipment uses less energy to do the same work." },
  { icon: Timer, title: "Longer equipment life", body: "Regular care delays costly replacements." },
  { icon: Siren, title: "Fewer emergencies", body: "Most breakdowns give warning signs a technician can spot." },
  { icon: FileText, title: "Records of every visit", body: "Documentation for owners, managers and inspectors." },
  { icon: Phone, title: "Priority scheduling", body: "Agreement customers move to the front of the line.", tbd: true },
  { icon: BadgePercent, title: "Repair discounts", body: "Savings on parts and labor for covered equipment.", tbd: true },
];

function Benefits() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading tone="dark" eyebrow="The payoff" title="What an agreement gets you." />
        </Reveal>
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, body, tbd }, i) => (
            <Reveal as="li" key={title} delay={0.04 * i} className="flex gap-4">
              <Icon className="mt-1 size-6 shrink-0 text-brand-light" />
              <span>
                <span className="block text-lg font-bold">
                  {tbd ? (
                    <Tbd note="Confirm this perk (content question 14)">{title}</Tbd>
                  ) : (
                    title
                  )}
                </span>
                <span className="mt-1 block leading-relaxed text-ink-muted">{body}</span>
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonial: the property-management review, full width.              */
/* ------------------------------------------------------------------ */

function Testimonial() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <figure className="grid gap-8 md:grid-cols-[auto_1fr] md:gap-12">
          <Quote className="size-14 text-brand" />
          <div>
            <blockquote className="font-heading text-2xl leading-snug font-bold sm:text-3xl">
              &ldquo;Working with MRI for our managed properties has been a wonderful experience.
              They are responsive, thorough and competent.&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
              <span className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-amber-400 text-amber-400" />
                ))}
              </span>
              Property management client
            </figcaption>
          </div>
        </figure>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ + closing CTA, with a pointer to residential plans.               */
/* ------------------------------------------------------------------ */

const faqs: Faq[] = [
  {
    question: "How often will you visit?",
    answer:
      "It depends on your equipment and how hard it works. Many buildings get a visit before each heating and cooling season, and busier systems more often. We'll set a schedule during the walkthrough.",
  },
  {
    question: "Can one agreement cover several buildings?",
    answer:
      "Yes. Property managers and owners with multiple locations can keep every building on one agreement and one schedule.",
  },
  {
    question: "Does an agreement cover plumbing too?",
    answer:
      "Yes. Agreements can include plumbing as well as heating and cooling, so one contractor looks after all of your building's mechanical systems.",
  },
  {
    question: "What happens if something breaks between visits?",
    answer:
      "Call us. We offer 24/7 emergency service, and because we already know your equipment, we can diagnose problems faster.",
  },
];

function Questions() {
  return (
    <section className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Service agreement questions." />
          <FaqList faqs={faqs} className="mt-10" />
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-4 lg:pt-24">
          <div className="border-2 border-brand bg-background p-8">
            <ShieldCheck className="size-8 text-brand" />
            <h3 className="mt-5 text-2xl font-bold">Get a quote for your building.</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Tell us about your building and equipment, and we&apos;ll put together an
              agreement that fits.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link href={estimateHref} className={cn(buttonVariants({ size: "lg" }), "h-12 text-base font-semibold")}>
                <ClipboardList /> Request a Quote
              </Link>
              <a
                href={company.phoneHref}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 text-base font-semibold")}
              >
                <Phone className="text-brand" /> {company.phone}
              </a>
            </div>
          </div>
          <Link
            href="/maintenance-plans"
            className="group flex items-center gap-4 border bg-background p-5 hover:border-brand/40"
          >
            <House className="size-5 text-brand" />
            <span className="flex-1 text-sm">
              <span className="block font-semibold">Looking for your home?</span>
              <span className="text-muted-foreground">See residential maintenance plans</span>
            </span>
            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
