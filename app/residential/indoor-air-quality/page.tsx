import type { Metadata } from "next";
import Link from "next/link";
import {
  AirVent,
  ArrowDown,
  ArrowRight,
  ClipboardList,
  CloudSun,
  Droplet,
  Droplets,
  Filter,
  Flame,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Sun,
  Wind,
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

export const metadata: Metadata = pageMetadata("/residential/indoor-air-quality");

export default function IndoorAirQualityPage() {
  return (
    <PageTransition>
      <JsonLd data={serviceJsonLd("/residential/indoor-air-quality")} />
      <Header />
      <TwoSeasons />
      <Solutions />
      <FilterScale />
      <OneSystem />
      <Questions />
    </PageTransition>
  );
}

/* ------------------------------------------------------------------ */
/* Header: the aside is a humidity gauge.                              */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <PageHeader
      crumbs={[
        { title: "Home", href: "/" },
        { title: "Residential", href: "/residential" },
      ]}
      current="Indoor Air Quality"
      eyebrow="Indoor air quality"
      icon={Wind}
      title="Cleaner, more comfortable air in every room."
      description="Whole-home filtration and humidity control from Lennox Healthy Climate®, built into your heating and cooling system and installed by MRI."
      actions={[
        { label: "Request an Estimate", href: estimateHref, icon: ClipboardList },
        { label: "Find Your Fix", href: "#seasons", icon: ArrowDown, variant: "outline" },
      ]}
      points={[
        { icon: ShieldCheck, label: "Licensed, Bonded & Insured" },
        { icon: Sparkles, label: "Lennox Healthy Climate® products" },
      ]}
      aside={<HumidityGauge />}
    />
  );
}

/** Semicircle gauge: too dry / ideal / too humid, with the needle in the ideal band. */
function HumidityGauge() {
  // Angles run from 180° (0% RH, left) to 0° (100% RH, right).
  const point = (pct: number, r: number) => {
    const a = Math.PI * (1 - pct / 100);
    return `${(150 + r * Math.cos(a)).toFixed(1)} ${(150 - r * Math.sin(a)).toFixed(1)}`;
  };
  const arc = (from: number, to: number) =>
    `M ${point(from, 120)} A 120 120 0 0 1 ${point(to, 120)}`;
  const needle = point(42, 96);

  return (
    <figure className="rounded-2xl border border-ink-border bg-white/5 p-6 backdrop-blur sm:p-8">
      <p className="text-sm font-semibold tracking-wider text-brand-light uppercase">
        Indoor humidity
      </p>
      <svg
        viewBox="0 0 300 170"
        className="mx-auto mt-4 w-full max-w-sm"
        role="img"
        aria-label="Humidity gauge: below 30% is too dry, 30 to 50% is ideal, above 60% is too humid"
      >
        <path d={arc(0, 29)} stroke="oklch(0.75 0.1 230)" strokeWidth="22" fill="none" />
        <path d={arc(31, 50)} stroke="oklch(0.72 0.15 150)" strokeWidth="22" fill="none" />
        <path d={arc(52, 59)} stroke="oklch(1 0 0 / 25%)" strokeWidth="22" fill="none" />
        <path d={arc(61, 100)} stroke="var(--brand)" strokeWidth="22" fill="none" />
        <line
          x1="150"
          y1="150"
          x2={needle.split(" ")[0]}
          y2={needle.split(" ")[1]}
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="150" cy="150" r="10" fill="white" />
      </svg>
      <figcaption className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
        <span>
          <span className="block font-semibold">Too dry</span>
          <span className="text-xs text-ink-muted">Under 30%</span>
        </span>
        <span>
          <span className="block font-semibold text-[oklch(0.8_0.15_150)]">Ideal</span>
          <span className="text-xs text-ink-muted">30–50%</span>
        </span>
        <span>
          <span className="block font-semibold">Too humid</span>
          <span className="text-xs text-ink-muted">Over 60%</span>
        </span>
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Two seasons: winter and summer problems side by side.               */
/* ------------------------------------------------------------------ */

const seasons = [
  {
    icon: Snowflake,
    name: "Winter",
    problem: "Air that's too dry",
    signs: [
      "Static shocks and dry, itchy skin",
      "Scratchy throat and dry sinuses",
      "Gaps in wood floors and trim",
      "The house feels colder than the thermostat says",
    ],
    fix: "Whole-home humidifier",
    className: "bg-ink text-ink-foreground",
    muted: "text-ink-muted",
    accent: "text-brand-light",
    dot: "bg-brand-light",
  },
  {
    icon: Sun,
    name: "Summer",
    problem: "Air that's too damp",
    signs: [
      "Musty smells, especially in the basement",
      "Condensation on windows and pipes",
      "A clammy feel even with the A/C on",
      "Mold or mildew spots",
    ],
    fix: "Dehumidifier",
    className: "bg-brand-subtle",
    muted: "text-muted-foreground",
    accent: "text-brand",
    dot: "bg-brand",
  },
];

function TwoSeasons() {
  return (
    <section id="seasons" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Minnesota air"
          title="Two seasons, two very different problems."
          description="Heating dries the air out all winter. Summer brings sticky, damp basements. The right equipment keeps your home in the comfortable middle all year."
        />
      </Reveal>

      <div className="mt-12 grid overflow-hidden rounded-3xl md:grid-cols-2">
        {seasons.map(({ icon: Icon, ...season }, i) => (
          <Reveal key={season.name} delay={0.08 * i} className={cn("flex flex-col p-8 sm:p-10", season.className)}>
            <div className="flex items-center gap-3">
              <Icon className={cn("size-7", season.accent)} />
              <p className={cn("text-sm font-semibold tracking-wider uppercase", season.accent)}>
                {season.name}
              </p>
            </div>
            <h3 className="mt-4 text-3xl font-bold">{season.problem}</h3>
            <ul className="mt-6 flex-1 space-y-3">
              {season.signs.map((sign) => (
                <li key={sign} className={cn("flex gap-3", season.muted)}>
                  <span className={cn("mt-2.5 size-1.5 shrink-0 rounded-full", season.dot)} />
                  {sign}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-current/15 pt-5 font-semibold">
              The fix: <span className={season.accent}>{season.fix}</span>
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Solutions: zig-zag rows, one per kind of equipment.                  */
/* ------------------------------------------------------------------ */

const solutions: {
  icon: typeof Filter;
  title: string;
  body: string;
  helps: string[];
  confirmed: boolean;
}[] = [
  {
    icon: Filter,
    title: "Whole-home air filtration",
    body: "A high-efficiency filter cabinet installed on your furnace catches far more dust, pollen and pet dander than a standard 1-inch filter, and needs changing less often.",
    helps: ["Allergies", "Dust", "Pets"],
    confirmed: true,
  },
  {
    icon: Droplets,
    title: "Whole-home humidifiers",
    body: "Adds just the right amount of moisture to the air your furnace delivers, so winter air feels warmer and gentler on your skin, sinuses and woodwork.",
    helps: ["Dry winter air", "Static", "Wood floors"],
    confirmed: true,
  },
  {
    icon: Droplet,
    title: "Dehumidifiers",
    body: "Pulls excess moisture out of the air in summer and in damp basements, helping prevent musty odors, mold and that clammy feeling.",
    helps: ["Musty basements", "Mold", "Comfort"],
    confirmed: true,
  },
  {
    icon: Sparkles,
    title: "Air purification",
    body: "Purifiers and UV lights work alongside filtration to reduce germs, mold spores and odors that a filter alone can't catch.",
    helps: ["Odors", "Germs", "Mold spores"],
    confirmed: false,
  },
  {
    icon: AirVent,
    title: "Fresh-air ventilation",
    body: "Tight, energy-efficient homes can trap stale air. A ventilator brings in fresh outdoor air while recovering heat from the air going out.",
    helps: ["Stale air", "Cooking odors", "Tight homes"],
    confirmed: false,
  },
];

function Solutions() {
  return (
    <section className="border-y bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="What we install"
            title="The right fix for your home's air."
          />
        </Reveal>

        <ol className="mt-14 space-y-6">
          {solutions.map(({ icon: Icon, title, body, helps, confirmed }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={0.04 * i}
              className={cn(
                "flex flex-col gap-6 rounded-2xl border bg-background p-6 sm:p-8 md:items-center",
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse md:text-right",
              )}
            >
              <span className="flex size-20 shrink-0 items-center justify-center rounded-2xl bg-brand text-brand-foreground">
                <Icon className="size-9" />
              </span>
              <div className="flex-1">
                <h3 className="text-2xl font-bold">
                  {confirmed ? (
                    title
                  ) : (
                    <Tbd note="Confirm whether MRI installs this (content question 5)">{title}</Tbd>
                  )}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
                <ul className={cn("mt-4 flex flex-wrap gap-2", i % 2 === 1 && "md:justify-end")}>
                  {helps.map((help) => (
                    <li
                      key={help}
                      className="rounded-full bg-brand-subtle px-3 py-1 text-xs font-semibold text-brand"
                    >
                      {help}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Filter scale: MERV ratings as a stepped bar.                         */
/* ------------------------------------------------------------------ */

const merv = [
  { range: "1–4", label: "Basic", catches: "Lint and large dust", shade: "bg-brand/20" },
  { range: "5–8", label: "Standard", catches: "Dust, pollen, mold spores", shade: "bg-brand/40" },
  { range: "9–12", label: "Better", catches: "Pet dander, fine dust", shade: "bg-brand/70" },
  { range: "13–16", label: "Best", catches: "Bacteria, smoke particles", shade: "bg-brand" },
];

function FilterScale() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:items-center lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Filters 101"
            title="Not all filters are created equal."
            description="Filters are rated by MERV: the higher the number, the smaller the particles they catch. A whole-home filter cabinet lets your system use a high-MERV filter without choking the airflow."
          />
          <p className="mt-6 rounded-xl border-l-4 border-brand bg-muted/60 p-4 text-sm leading-relaxed">
            <span className="font-semibold">Quick tip:</span> check a standard 1-inch filter
            every month and replace it at least every 1–3 months, more often with pets.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex items-end gap-2 sm:gap-3">
            {merv.map((step, i) => (
              <div key={step.range} className="flex-1">
                <div
                  className={cn("rounded-t-xl", step.shade)}
                  style={{ height: `${70 + i * 45}px` }}
                />
                <p className="mt-3 font-heading text-lg font-extrabold sm:text-2xl">
                  MERV {step.range}
                </p>
                <p className="text-sm font-semibold">{step.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {step.catches}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* One system: Healthy Climate ties into heating and cooling.           */
/* ------------------------------------------------------------------ */

function OneSystem() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold tracking-wider text-brand-light uppercase">
              Lennox Healthy Climate®
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Part of one comfort system.</h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              Healthy Climate products are designed to work with Lennox furnaces and air
              conditioners, sharing the same blower and ductwork for consistent temperatures,
              balanced humidity and cleaner air.
            </p>
          </div>
          {[
            { icon: Flame, title: "Heating", href: "/residential/heating" },
            { icon: Snowflake, title: "Cooling", href: "/residential/cooling" },
          ].map(({ icon: Icon, title, href }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-4 rounded-2xl border border-ink-border p-6 transition-colors hover:bg-white/5"
            >
              <Icon className="size-7 text-brand-light" />
              <span className="flex-1 text-xl font-bold">{title}</span>
              <ArrowRight className="size-5 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink-foreground" />
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ: header row with a CTA, accordion full width below.              */
/* ------------------------------------------------------------------ */

const faqs: Faq[] = [
  {
    question: "What's the ideal indoor humidity?",
    answer:
      "Generally 30 to 50 percent. In very cold weather, aim for the lower end of that range to avoid condensation on windows.",
  },
  {
    question: "Do I need a humidifier in Minnesota?",
    answer:
      "Many Minnesota homes do. Heating cold outdoor air dries it out, so indoor humidity often drops well below 30 percent in winter. A whole-home humidifier on your furnace fixes it for every room at once.",
  },
  {
    question: "Will a better filter help my allergies?",
    answer:
      "A higher-efficiency filter catches more pollen, dust and pet dander, which can help. A whole-home filter cabinet lets you use a high-efficiency filter without restricting airflow through your system.",
  },
  {
    question: "How often should I change my furnace filter?",
    answer:
      "Check a standard 1-inch filter monthly and replace it at least every 1 to 3 months. Thicker whole-home filters usually last longer. We'll tell you the right schedule for yours.",
  },
  {
    question: "Can air quality products be added to my existing system?",
    answer:
      "Usually, yes. Filtration and humidifiers are typically installed on your existing furnace and ductwork. We'll look at your system and recommend what fits.",
  },
];

function Questions() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow="FAQ" title="Air quality questions." />
        <Link
          href={estimateHref}
          className={cn(buttonVariants({ size: "lg" }), "h-12 w-fit px-6 text-base font-semibold")}
        >
          <ClipboardList /> Request an Estimate
        </Link>
      </Reveal>
      <Reveal delay={0.1}>
        <FaqList faqs={faqs} className="mt-10" />
      </Reveal>
      <Reveal delay={0.15}>
        <p className="mt-8 flex items-center gap-2 text-muted-foreground">
          <CloudSun className="size-5 text-brand" /> Questions about your home&apos;s air? Call{" "}
          <a href={company.phoneHref} className="font-semibold text-brand hover:underline">
            {company.phone}
          </a>
        </p>
      </Reveal>
    </section>
  );
}
