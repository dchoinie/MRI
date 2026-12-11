import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Award,
  Check,
  ClipboardList,
  ExternalLink,
  Flame,
  Phone,
  Search,
  ShieldCheck,
  Siren,
  Star,
  Wrench,
} from "lucide-react";

import heroImage from "@/public/workers3.jpg";
import lennoxImage from "@/public/workers2.jpg";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading, Tbd } from "@/components/site/section-heading";
import { PageHeader } from "@/components/site/page-header";
import { type Faq, FaqList } from "@/components/services/faq-list";
import { company, estimateHref } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/site/json-ld";
import { PageTransition } from "@/components/site/page-transition";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/residential/heating");

export default function HeatingPage() {
  return (
    <PageTransition>
      <JsonLd data={serviceJsonLd("/residential/heating")} />
      <Hero />
      <Services />
      <Signs />
      <RepairOrReplace />
      <Lennox />
      <Process />
      <MoneyBand />
      <Questions />
    </PageTransition>
  );
}

/* ------------------------------------------------------------------ */
/* Header: standard page header with a "where are you?" triage bar.   */
/* ------------------------------------------------------------------ */

const triage = [
  {
    icon: Siren,
    label: "My heat is out",
    detail: `Call 24/7: ${company.emergencyPhone}`,
    href: company.emergencyPhoneHref,
    urgent: true,
  },
  {
    icon: Search,
    label: "Something's not right",
    detail: "Common warning signs",
    href: "#signs",
  },
  {
    icon: Wrench,
    label: "Repair or replace?",
    detail: "How to decide",
    href: "#replace",
  },
];

function Hero() {
  return (
    <PageHeader
      crumbs={[
        { title: "Home", href: "/" },
        { title: "Residential", href: "/residential" },
      ]}
      current="Heating"
      eyebrow="Furnaces & heat pumps"
      icon={Flame}
      title="Warm homes through every Minnesota winter."
      description="Furnace and heat pump repair, replacement and tune-ups for Mankato homes, from a Lennox authorized dealer that answers the phone when it's below zero."
      actions={[
        {
          label: "Free Furnace Estimate",
          href: estimateHref,
          icon: ClipboardList,
        },
        {
          label: "Book a Repair",
          href: company.phoneHref,
          icon: Wrench,
          variant: "outline",
        },
      ]}
      points={[
        { icon: ShieldCheck, label: "Licensed, Bonded & Insured" },
        { icon: Award, label: "Lennox Authorized Dealer" },
      ]}
      image={heroImage}
      imageAlt="HVAC technician testing a furnace's wiring with a multimeter"
      imagePosition="70% 30%"
      overlap={
        <ul className="grid overflow-hidden rounded-2xl border bg-background shadow-xl md:grid-cols-3">
          {triage.map(({ icon: Icon, label, detail, href, urgent }, i) => (
            <li
              key={label}
              className={cn(i > 0 && "border-t md:border-t-0 md:border-l")}
            >
              <a
                href={href}
                className={cn(
                  "group flex h-full items-center gap-4 p-6 transition-colors lg:p-8",
                  urgent
                    ? "bg-brand text-brand-foreground hover:bg-brand-hover"
                    : "hover:bg-muted/60",
                )}
              >
                <span
                  className={cn(
                    "flex size-12 shrink-0 items-center justify-center rounded-full",
                    urgent ? "bg-white/15" : "bg-brand-subtle text-brand",
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-heading text-lg font-bold">
                    {label}
                  </span>
                  <span
                    className={cn(
                      "text-sm",
                      urgent ? "text-white/85" : "text-muted-foreground",
                    )}
                  >
                    {detail}
                  </span>
                </span>
                {urgent ? (
                  <Phone className="size-5 shrink-0" />
                ) : (
                  <ArrowDown className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-y-0.5" />
                )}
              </a>
            </li>
          ))}
        </ul>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* Services: statement on the left, a ruled list on the right.         */
/* ------------------------------------------------------------------ */

// TODO(MRI): confirm the full list of heating services, e.g. boilers, ductless (content question 5).
const services = [
  {
    title: "Repair",
    body: "Furnaces, heat pumps and boilers, from a failed igniter to a rusted-out fitting, diagnosed and fixed right the first time.",
  },
  {
    title: "Replacement",
    body: "A high-efficiency Lennox system sized for your home, often installed in a single day.",
  },
  {
    title: "New installation",
    body: "Heating designed for new homes, additions and remodels.",
    link: {
      title: "New homes & remodels",
      href: "/residential/new-homes-remodels",
    },
  },
  {
    title: "Tune-ups & maintenance",
    body: "A yearly check-up that keeps your system efficient and catches small problems early.",
    link: { title: "Maintenance plans", href: "/maintenance-plans" },
  },
];

function Services() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="What we do"
          title="One team for the life of your system."
          description="We design the right system, install it properly and keep it running efficiently for many years to come."
        />
      </Reveal>
      <Reveal delay={0.1}>
        <dl className="divide-y border-y">
          {services.map((service) => (
            <div
              key={service.title}
              className="grid gap-2 py-6 sm:grid-cols-[12rem_1fr] sm:gap-6"
            >
              <dt className="font-heading text-xl font-bold">
                {service.title}
              </dt>
              <dd className="leading-relaxed text-muted-foreground">
                {service.body}
                {service.link && (
                  <Link
                    href={service.link.href}
                    className="mt-2 flex w-fit items-center gap-1 text-sm font-semibold text-brand hover:underline"
                  >
                    {service.link.title} <ArrowRight className="size-4" />
                  </Link>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Warning signs: numbered grid, closed by a full-width emergency bar. */
/* ------------------------------------------------------------------ */

const signs = [
  {
    title: "No heat, or not enough",
    body: "The furnace runs but rooms stay cold, or it won't turn on at all.",
  },
  {
    title: "Strange noises",
    body: "Banging, squealing, rattling or grinding when the system starts or runs.",
  },
  {
    title: "Short cycling",
    body: "It turns on and off more often than it should, or never seems to shut off.",
  },
  {
    title: "Rising energy bills",
    body: "Heating costs keep climbing even though your usage hasn't changed.",
  },
  {
    title: "Uneven temperatures",
    body: "Some rooms are too hot while others never warm up.",
  },
  {
    title: "Yellow pilot or burner flame",
    body: "A healthy gas flame burns blue. Yellow can mean incomplete combustion.",
  },
];

function Signs() {
  return (
    <section id="signs" className="scroll-mt-24 bg-muted/60">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Warning signs"
            title="Is your furnace trying to tell you something?"
            description="Call us if you notice any of these. Catching a problem early usually means a smaller repair bill."
          />
        </Reveal>
        <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {signs.map((sign, i) => (
            <Reveal
              as="li"
              key={sign.title}
              delay={0.04 * i}
              className="border-t-2 border-foreground/80 pt-5"
            >
              <span className="font-heading text-sm font-bold text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-xl font-bold">{sign.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {sign.body}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col gap-6 rounded-2xl bg-ink p-6 text-ink-foreground sm:p-8 md:flex-row md:items-center">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-brand">
              <Siren className="size-6" />
            </span>
            <div className="flex-1">
              <p className="text-xl font-bold">
                Smell gas? Leave the house first, then call your gas utility or
                911.
              </p>
              <p className="mt-1 text-ink-muted">
                For no heat or any other heating emergency, we answer 24/7.
              </p>
            </div>
            <a
              href={company.emergencyPhoneHref}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 px-6 text-base font-semibold",
              )}
            >
              <Phone /> {company.emergencyPhone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Repair or replace: side-by-side comparison.                         */
/* ------------------------------------------------------------------ */

const repairWhen = [
  "The system is under about 10 years old",
  "It's the first significant problem",
  "The repair costs a fraction of a new system",
  "Your energy bills are steady",
];

const replaceWhen = [
  "The furnace is 15+ years old",
  "It needs repairs every season",
  "Energy bills keep creeping up",
  "Some rooms never get comfortable",
];

function RepairOrReplace() {
  return (
    <section
      id="replace"
      className="scroll-mt-24 mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Repair or replace?"
          title="Honest advice, not a sales pitch."
          description="Every system is different, but these are the rules of thumb we walk homeowners through."
        />
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-12 grid overflow-hidden rounded-2xl border md:grid-cols-2">
          <div className="p-8 lg:p-10">
            <p className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
              Repair is usually right when
            </p>
            <ul className="mt-6 space-y-4">
              {repairWhen.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-foreground/60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t bg-brand-subtle p-8 md:border-t-0 md:border-l lg:p-10">
            <p className="text-sm font-semibold tracking-wider text-brand uppercase">
              Consider replacing when
            </p>
            <ul className="mt-6 space-y-4">
              {replaceWhen.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="mt-8 text-center text-muted-foreground">
          Not sure? We&apos;ll take a look and give you a{" "}
          <Link
            href={estimateHref}
            className="font-semibold text-brand hover:underline"
          >
            free estimate on a new system
          </Link>{" "}
          so you can compare.
        </p>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Lennox: photo with a dealer badge, equipment list alongside.        */
/* ------------------------------------------------------------------ */

const equipment = [
  {
    title: "Gas furnaces",
    body: "High-efficiency models built for northern winters.",
  },
  {
    title: "Heat pumps",
    body: "Efficient electric heating that also cools in summer.",
  },
  {
    title: "Smart thermostats",
    body: "Control and monitor your comfort from your phone.",
  },
  {
    title: "Healthy Climate® products",
    body: "Filtration and humidity control for cleaner air.",
    href: "/residential/indoor-air-quality",
  },
];

function Lennox() {
  return (
    <section className="border-y bg-muted/40">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-8 lg:py-28">
        <Reveal className="relative">
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-[2rem] shadow-xl">
            <Image
              src={lennoxImage}
              alt="Technician looking up furnace parts on a phone while servicing a furnace"
              fill
              placeholder="blur"
              sizes="(min-width: 1280px) 520px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-3 -bottom-5 rotate-2 rounded-xl bg-brand px-5 py-4 text-brand-foreground shadow-lg sm:-right-6">
            <p className="text-xs font-semibold tracking-wider uppercase opacity-85">
              Authorized
            </p>
            <p className="font-heading text-2xl font-extrabold">
              Lennox Dealer
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <SectionHeading
            eyebrow="Equipment we install"
            title="Built to work as one system."
            description="Lennox heating, cooling and Healthy Climate® products deliver efficient, economical comfort on their own, and even better together: consistent temperatures, balanced humidity and cleaner indoor air."
          />
          <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2">
            {equipment.map((item) => {
              const content = (
                <>
                  <span className="flex items-center justify-between font-heading text-lg font-bold">
                    {item.title}
                    {item.href && <ArrowRight className="size-4 text-brand" />}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </span>
                </>
              );
              return (
                <li key={item.title} className="bg-background">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="block h-full p-5 hover:bg-muted/60"
                    >
                      {content}
                    </Link>
                  ) : (
                    <div className="h-full p-5">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <a
            href="https://www.lennox.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            Browse Lennox products <ExternalLink className="size-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Process: horizontal timeline, then a customer's own words.          */
/* ------------------------------------------------------------------ */

const steps = [
  {
    title: "Free in-home estimate",
    body: "We set up a convenient time to look at your home and your current system.",
  },
  {
    title: "The right system",
    body: "We explain your options and recommend equipment sized for your house and budget.",
  },
  {
    title: "Clean installation",
    body: "Our crew installs it properly, cleans up, and shows you how everything works.",
  },
  {
    title: "Rebates handled",
    body: "We find qualifying Energy Star equipment and fill out the rebate paperwork for you.",
  },
];

function Process() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Replacing your system"
            title="A new furnace, without the hassle."
          />
        </Reveal>

        <div className="relative mt-14">
          <div
            aria-hidden
            className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-0.5 bg-border md:block"
          />
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                delay={0.08 * i}
                className="relative flex gap-5 md:flex-col md:items-center md:text-center"
              >
                <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-lg font-bold text-brand-foreground ring-8 ring-background">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-lg font-bold md:mt-4">
                    {step.title}
                  </span>
                  <span className="mt-1 block leading-relaxed text-muted-foreground">
                    {step.body}
                  </span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>

      <Reveal delay={0.1}>
        <figure className="mx-auto mt-20 max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div
            className="flex justify-center gap-1"
            role="img"
            aria-label="5 out of 5 stars"
          >
            {Array.from({ length: 5 }).map((_, s) => (
              <Star key={s} className="size-5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <blockquote className="mt-6 font-heading text-2xl leading-snug font-bold text-balance sm:text-3xl">
            &ldquo;It was a big job but they got it done in one day. Both
            installers were courteous and made sure our cats didn&apos;t get
            out, plus the area they worked in was all cleaned up when they
            left.&rdquo;
          </blockquote>
          <figcaption className="mt-6 text-sm font-semibold text-muted-foreground">
            Homeowner, Lennox furnace &amp; A/C replacement
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Money: one slim band instead of the home page's cards.              */
/* ------------------------------------------------------------------ */

function MoneyBand() {
  return (
    <section className="bg-brand text-brand-foreground">
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:gap-12 lg:px-8">
        <div className="flex-1">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Rebates, financing and maintenance plans.
          </h2>
          <p className="mt-2 text-white/85">
            Financing options on new systems{" "}
            <Tbd note="Current financing partner and terms (content question 15)">
              details TBD
            </Tbd>
            , rebate paperwork done for you, and plans that keep your furnace
            tuned up every year.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/financing"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "h-12 px-6 text-base font-semibold",
            )}
          >
            Financing &amp; rebates
          </Link>
          <Link
            href="/maintenance-plans"
            className={cn(
              buttonVariants({ variant: "ghost", size: "lg" }),
              "h-12 border border-white/40 px-6 text-base font-semibold text-brand-foreground hover:bg-white/10 hover:text-brand-foreground",
            )}
          >
            Maintenance plans <ArrowRight />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ: single centered column.                                        */
/* ------------------------------------------------------------------ */

// TODO(MRI): add "Do you service brands other than Lennox?" once confirmed (content question 7).
const faqs: Faq[] = [
  {
    question: "Do you offer free estimates on a new furnace or heat pump?",
    answer:
      "Yes. We'll set up a convenient time to look at your home and give you a free estimate on a new heating system or on upgrading your existing one.",
  },
  {
    question: "Should I repair or replace my furnace?",
    answer:
      "It depends on the age of the system, how often it needs repairs and what it costs to run. If your furnace is more than 15 years old, needs frequent repairs or your energy bills keep rising, replacement is often the better long-term value. We'll give you an honest recommendation either way.",
  },
  {
    question: "What's the difference between a furnace and a heat pump?",
    answer:
      "A furnace burns fuel, usually natural gas, to create heat. A heat pump uses electricity to move heat from outside into your home, and can also cool in the summer. In Minnesota, many homeowners pair a heat pump with a gas furnace so each runs when it's most efficient. We'll help you decide what fits your home.",
  },
  {
    question: "What if my heat goes out at night or on a weekend?",
    answer:
      "Call us any time. We offer 24/7 emergency service, because a furnace failure in a Minnesota winter can't wait until Monday.",
  },
  {
    question: "How often should my furnace be serviced?",
    answer:
      "Once a year, ideally in the fall before the heating season starts. Regular maintenance keeps your system efficient, extends its life and helps prevent breakdowns. Ask us about our maintenance plans.",
  },
  {
    question: "Can you help with rebates and financing?",
    answer:
      "Yes. We help you find Energy Star equipment that qualifies for rebates, fill out the rebate paperwork for you, and can tell you about financing options on new systems.",
  },
];

function Questions() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="FAQ"
          title="Heating questions, answered."
          description={
            <>
              Don&apos;t see yours? Call us at{" "}
              <a
                href={company.phoneHref}
                className="font-semibold text-brand hover:underline"
              >
                {company.phone}
              </a>
              .
            </>
          }
        />
      </Reveal>
      <Reveal delay={0.1}>
        <FaqList faqs={faqs} className="mt-12" />
      </Reveal>
    </section>
  );
}
