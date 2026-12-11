import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  CalendarCheck,
  Check,
  ClipboardList,
  CreditCard,
  FileCheck2,
  Flame,
  Heater,
  Landmark,
  Phone,
  PiggyBank,
  Receipt,
  Snowflake,
  Tag,
  Wind,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading, Tbd } from "@/components/site/section-heading";
import { type Faq, FaqList } from "@/components/services/faq-list";
import { company, estimateHref } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Financing & Rebates on Heating, Cooling and Water Heaters",
  description:
    "Financing options, Energy Star rebates and rebate paperwork help on new furnaces, air conditioners, heat pumps and water heaters from MRI in Mankato, MN.",
};

// TODO(MRI): financing partner, terms, current promotions and which utilities serve customers (content question 15).
export default function FinancingPage() {
  return (
    <>
      <Header />
      <Guide />
      <Paperwork />
      <Questions />
      <Closing />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Header: the aside shows how the cost of a new system comes down.     */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <PageHeader
      current="Financing & Rebates"
      eyebrow="Financing & rebates"
      icon={PiggyBank}
      title="A new system for less than you think."
      description="Rebates bring the price down, financing spreads out the rest, and we handle the rebate paperwork for you. Here's how to make a new furnace, air conditioner or water heater fit your budget."
      actions={[
        { label: "Get a Free Estimate", href: estimateHref, icon: ClipboardList },
        { label: `Call ${company.phone}`, href: company.phoneHref, icon: Phone, variant: "outline" },
      ]}
      points={[
        { icon: FileCheck2, label: "We fill out the rebate forms" },
        { icon: BadgePercent, label: "Energy Star rebate help" },
      ]}
      aside={<CostStack />}
    />
  );
}

/**
 * Illustrative, no dollar figures. Row 1 is the full price; row 2 is what's left
 * once rebates come off (the removed part is a ghost outline, not a colored add-on);
 * row 3 splits what's left into monthly payments that line up with row 2.
 */
function CostStack() {
  const remaining = 72; // % of the full price left after rebates and promotions

  return (
    <div className="rounded-2xl border border-ink-border bg-white/5 p-6 backdrop-blur sm:p-8">
      <p className="text-sm font-semibold tracking-wider text-brand-light uppercase">
        How the cost comes down
      </p>

      <ol className="mt-6 space-y-6">
        <li>
          <p className="mb-2 flex items-baseline gap-2 text-sm text-ink-muted">
            <span className="font-mono text-xs text-ink-foreground">1</span> New system price
          </p>
          <div className="flex h-10 items-center rounded-lg bg-ink-foreground px-4 text-sm font-semibold text-ink">
            Full price
          </div>
        </li>

        <li>
          <p className="mb-2 flex items-baseline gap-2 text-sm text-ink-muted">
            <span className="font-mono text-xs text-ink-foreground">2</span> Rebates &amp;
            promotions come off
          </p>
          <div className="flex h-10 gap-1">
            <div
              className="flex items-center rounded-lg bg-ink-foreground px-4 text-sm font-semibold text-ink"
              style={{ width: `${remaining}%` }}
            >
              What&apos;s left
            </div>
            <div
              className="flex-1 rounded-lg border-2 border-dashed border-brand-light/70 bg-[repeating-linear-gradient(135deg,transparent_0_6px,oklch(1_0_0/8%)_6px_8px)]"
              aria-hidden
            />
          </div>
          <p
            className="mt-2 text-right text-xs font-semibold text-brand-light"
            style={{ paddingLeft: `${remaining}%` }}
          >
            − Rebates &amp; promos
          </p>
        </li>

        <li>
          <p className="mb-2 flex items-baseline gap-2 text-sm text-ink-muted">
            <span className="font-mono text-xs text-ink-foreground">3</span> Financing spreads out
            what&apos;s left
          </p>
          <div className="grid h-10 grid-cols-12 gap-1" style={{ width: `${remaining}%` }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="rounded-sm bg-ink-foreground" />
            ))}
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-ink-foreground">
            <Check className="size-3.5 text-brand-light" strokeWidth={3} />
            Small monthly payments instead of one big bill
          </p>
        </li>
      </ol>

      <p className="mt-6 border-t border-ink-border pt-4 text-xs text-ink-muted">
        Illustration only. Rebates, promotions and terms vary by equipment, utility and
        approval.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Guide: long-form sections with a sticky table of contents.           */
/* ------------------------------------------------------------------ */

const toc = [
  { id: "financing", title: "Financing", icon: CreditCard },
  { id: "rebates", title: "Utility rebates", icon: Receipt },
  { id: "promotions", title: "Manufacturer promotions", icon: Tag },
  { id: "tax-credits", title: "Tax credits", icon: Landmark },
  { id: "maintenance", title: "Maintenance savings", icon: CalendarCheck },
];

const rebateEquipment = [
  { icon: Flame, label: "Furnaces" },
  { icon: Snowflake, label: "Air conditioners" },
  { icon: Wind, label: "Heat pumps" },
  { icon: Heater, label: "Water heaters" },
];

function Guide() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-20">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-28">
            <p className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
              Ways to save
            </p>
            <ol className="mt-4 space-y-1 border-l">
              {toc.map(({ id, title, icon: Icon }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="-ml-px flex items-center gap-3 border-l-2 border-transparent py-2 pl-4 text-sm font-medium text-muted-foreground hover:border-brand hover:text-foreground"
                  >
                    <Icon className="size-4 text-brand" /> {title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="max-w-3xl space-y-20">
          <GuideSection id="financing" icon={CreditCard} eyebrow="Pay over time" title="Financing on new systems">
            <p>
              A furnace or air conditioner rarely fails at a convenient time. Financing lets you
              replace it now and pay for it in monthly installments, instead of all at once.
            </p>
            <div className="mt-6 rounded-xl border bg-muted/40 p-6">
              <p className="font-semibold">Current financing</p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-brand" />
                  Available on new heating and cooling systems
                </li>
                <li className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-brand" />
                  <span>
                    Financing partner and terms{" "}
                    <Tbd note="Partner and current offers (content question 15)">TBD</Tbd>
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-brand" />
                  Subject to credit approval
                </li>
              </ul>
            </div>
            <p className="mt-6">
              Ask about financing when we come out for your free estimate, and we&apos;ll walk you
              through the options alongside the price.
            </p>
          </GuideSection>

          <GuideSection id="rebates" icon={Receipt} eyebrow="Money back" title="Utility rebates">
            <p>
              Many Energy Star products qualify for substantial rebates. We&apos;ll help you find
              the Energy Star equipment you need to qualify, and help you with the rebate forms.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {rebateEquipment.map(({ icon: Icon, label }) => (
                <li key={label} className="flex flex-col items-center gap-2 rounded-xl border p-4 text-center">
                  <Icon className="size-6 text-brand" />
                  <span className="text-sm font-semibold">{label}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              Rebate amounts are set by your utility and change from year to year. We&apos;ll check
              what&apos;s available from{" "}
              <Tbd note="Which utilities serve MRI's customers (content question 15)">
                your gas and electric utility
              </Tbd>{" "}
              when we quote your system.
            </p>
          </GuideSection>

          <GuideSection id="promotions" icon={Tag} eyebrow="Seasonal offers" title="Manufacturer promotions">
            <p>
              As a Lennox authorized dealer, we can pass along Lennox&apos;s seasonal promotions on
              qualifying systems when they&apos;re running.{" "}
              <Tbd note="Whether MRI offers Lennox promotions and how to show them (content question 15, feature question 7)">
                Current offers TBD
              </Tbd>
            </p>
          </GuideSection>

          <GuideSection id="tax-credits" icon={Landmark} eyebrow="At tax time" title="Tax credits">
            <p>
              Federal and state tax incentives for energy-efficient equipment change often. Ask us
              when you get your estimate, and we&apos;ll point you to what currently applies. For
              advice on your own taxes, check with your tax professional.
            </p>
          </GuideSection>

          <GuideSection id="maintenance" icon={CalendarCheck} eyebrow="Save every year" title="Maintenance savings">
            <p>
              The cheapest repair is the one you never need. A routine maintenance plan keeps your
              system efficient, lowers energy bills and helps your equipment last longer.
            </p>
            <Link
              href="/maintenance-plans"
              className="mt-5 inline-flex items-center gap-1 font-semibold text-brand hover:underline"
            >
              See maintenance plans <ArrowRight className="size-4" />
            </Link>
          </GuideSection>
        </div>
      </div>
    </section>
  );
}

function GuideSection({
  id,
  icon: Icon,
  eyebrow,
  title,
  children,
}: {
  id: string;
  icon: typeof CreditCard;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <article id={id} className="scroll-mt-28">
        <div className="flex items-center gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-subtle text-brand">
            <Icon className="size-6" />
          </span>
          <div>
            <p className="text-sm font-semibold tracking-wider text-brand uppercase">{eyebrow}</p>
            <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          </div>
        </div>
        <div className="mt-6 text-lg leading-relaxed text-muted-foreground [&_p]:text-pretty">
          {children}
        </div>
      </article>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* Paperwork: a "form" with every box already checked by MRI.           */
/* ------------------------------------------------------------------ */

const paperwork = [
  { field: "Qualifying equipment", value: "Energy Star model selected" },
  { field: "Model & serial numbers", value: "Recorded at install" },
  { field: "Efficiency certificate", value: "Pulled for your system" },
  { field: "Invoice & proof of install", value: "Attached" },
  { field: "Rebate form", value: "Filled out for you" },
];

function Paperwork() {
  return (
    <section className="bg-muted/60">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Rebate paperwork"
            title="Forms? We've got them."
            description="Rebate paperwork is where most people leave money on the table. We pride ourselves on being a full-service contractor, from installation to filling out your rebate paperwork."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto max-w-md rotate-1 rounded-sm bg-background p-8 shadow-xl ring-1 ring-border">
            <div className="flex items-center justify-between border-b-2 border-foreground pb-3">
              <p className="font-heading text-lg font-extrabold tracking-tight uppercase">Rebate application</p>
              <Receipt className="size-5 text-muted-foreground" />
            </div>
            <ul className="mt-4 divide-y divide-dashed">
              {paperwork.map((row) => (
                <li key={row.field} className="flex items-start gap-3 py-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-sm bg-brand text-brand-foreground">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      {row.field}
                    </span>
                    <span className="font-medium">{row.value}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-end justify-between">
              <span className="text-xs text-muted-foreground">Prepared by</span>
              <span className="-rotate-6 rounded border-2 border-brand px-3 py-1 font-heading text-sm font-extrabold tracking-widest text-brand uppercase">
                Done by MRI
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ: centered narrow accordion.                                      */
/* ------------------------------------------------------------------ */

const faqs: Faq[] = [
  {
    question: "Do you offer financing on a new furnace or air conditioner?",
    answer:
      "Yes. Financing options are available on new heating and cooling systems, subject to credit approval. Ask about current terms when we give you your free estimate.",
  },
  {
    question: "Which equipment qualifies for rebates?",
    answer:
      "Many Energy Star furnaces, air conditioners, heat pumps and water heaters qualify for utility rebates. Amounts and requirements vary by utility and change each year, so we'll check what's available when we quote your system.",
  },
  {
    question: "Do I have to fill out the rebate forms myself?",
    answer:
      "No. We'll help you choose equipment that qualifies and fill out the rebate paperwork for you.",
  },
  {
    question: "Are there tax credits for a new system?",
    answer:
      "Tax incentives for energy-efficient equipment change often. Ask us what currently applies, and check with your tax professional about your own situation.",
  },
];

function Questions() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading align="center" eyebrow="FAQ" title="Financing & rebate questions." />
      </Reveal>
      <Reveal delay={0.1}>
        <FaqList faqs={faqs} className="mt-10" />
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing: equipment links plus the estimate CTA.                       */
/* ------------------------------------------------------------------ */

const equipmentLinks = [
  { icon: Flame, title: "Heating", href: "/residential/heating" },
  { icon: Snowflake, title: "Cooling", href: "/residential/cooling" },
  { icon: Heater, title: "Water heaters", href: "/residential/water-heaters" },
];

function Closing() {
  return (
    <section className="bg-brand text-brand-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8 lg:py-20">
        <Reveal>
          <h2 className="text-3xl font-bold sm:text-4xl">Find out what you&apos;ll actually pay.</h2>
          <p className="mt-3 max-w-xl text-white/85">
            We&apos;ll quote your new system, check the rebates you qualify for and go over
            financing, all in one free visit.
          </p>
          <Link
            href={estimateHref}
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "mt-8 h-12 px-6 text-base font-semibold")}
          >
            <ClipboardList /> Get a Free Estimate
          </Link>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="divide-y divide-white/20 border-y border-white/20">
            {equipmentLinks.map(({ icon: Icon, title, href }) => (
              <li key={href}>
                <Link href={href} className="group flex items-center gap-4 py-4">
                  <Icon className="size-5" />
                  <span className="flex-1 text-lg font-semibold">{title}</span>
                  <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
