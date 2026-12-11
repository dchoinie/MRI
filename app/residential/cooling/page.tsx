import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowDown,
  ArrowRight,
  Award,
  Check,
  ClipboardList,
  Droplets,
  Fan,
  Flame,
  Gauge,
  Phone,
  Power,
  Snowflake,
  SunMedium,
  ThermometerSun,
  Volume2,
  Wind,
  Wrench,
  Zap,
} from "lucide-react"

import condenserImage from "@/public/hero.jpg"
import { buttonVariants } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Reveal } from "@/components/site/reveal"
import { SectionHeading, Tbd } from "@/components/site/section-heading"
import { PageHeader } from "@/components/site/page-header"
import { type Faq, FaqList } from "@/components/services/faq-list"
import { company, estimateHref } from "@/lib/site-config"
import { cn } from "@/lib/utils"
import { JsonLd } from "@/components/site/json-ld"
import { PageTransition } from "@/components/site/page-transition"
import { pageMetadata, serviceJsonLd } from "@/lib/seo"

export const metadata: Metadata = pageMetadata("/residential/cooling")

export default function CoolingPage() {
  return (
    <PageTransition>
      <JsonLd data={serviceJsonLd("/residential/cooling")} />
      <Hero />
      <BeforeYouCall />
      <Services />
      <Seasons />
      <WholeHome />
      <Questions />
    </PageTransition>
  )
}

/* ------------------------------------------------------------------ */
/* Header: the standard page header.                                    */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <PageHeader
      crumbs={[
        { title: "Home", href: "/" },
        { title: "Residential", href: "/residential" },
      ]}
      current="Cooling"
      eyebrow="Central air conditioning"
      icon={Snowflake}
      title="Cool, quiet comfort all summer long."
      description="Air conditioner repair, replacement and tune-ups for Mankato homes. We design the right system, install it properly and keep it running efficiently for years."
      actions={[
        { label: "Book a Spring Tune-Up", href: estimateHref, icon: Gauge },
        {
          label: "A/C Not Cooling?",
          href: "#before-you-call",
          icon: ArrowDown,
          variant: "outline",
        },
      ]}
      points={[
        { icon: Award, label: "Lennox Authorized Dealer" },
        { icon: ClipboardList, label: "Free estimates on new systems" },
        { icon: Check, label: "Rebate paperwork done for you" },
      ]}
      image={condenserImage}
      imageAlt="Technician checking a Lennox air conditioner with a diagnostic app"
      imagePosition="60% 55%"
    />
  )
}

/* ------------------------------------------------------------------ */
/* Services: vertical tabs, one panel per kind of job.                 */
/* ------------------------------------------------------------------ */

// TODO(MRI): confirm cooling services offered, e.g. ductless mini-splits (content question 5).
const services = [
  {
    value: "repair",
    icon: Wrench,
    label: "Repair",
    title: "Fast, accurate A/C repair.",
    body: "When your air conditioner stops keeping up, we track down the cause and fix it right, whether it's a failed capacitor, a refrigerant leak or a worn-out fan motor.",
    points: ["Diagnosis of the whole system, not just the symptom", "Upfront explanation before we start work", "Lennox and other major brands"],
    pointsTbd: 2,
  },
  {
    value: "replacement",
    icon: Snowflake,
    label: "Replacement",
    title: "A new system, sized for your home.",
    body: "An oversized or undersized air conditioner costs more to run and never feels quite right. We assess your home and recommend a Lennox system that fits it and your budget.",
    points: ["Free in-home estimate", "High-efficiency, Energy Star-qualified options", "Rebate paperwork filled out for you"],
  },
  {
    value: "tune-up",
    icon: Gauge,
    label: "Tune-ups",
    title: "Keep it running at peak efficiency.",
    body: "A spring tune-up cleans and checks your system before the first heat wave, so it runs efficiently all summer and small problems get caught early.",
    points: ["Best scheduled in spring", "Lower energy bills and fewer breakdowns", "Available as part of a maintenance plan"],
    link: { title: "See maintenance plans", href: "/maintenance-plans" },
  },
  {
    value: "new",
    icon: Fan,
    label: "New installation",
    title: "Adding central air or building new.",
    body: "From adding central air to an older home to designing cooling for a new build or addition, we handle the equipment, ductwork and controls.",
    points: ["New homes, additions and remodels", "Ductwork designed for even cooling", "Works with your existing furnace"],
    link: { title: "New homes & remodels", href: "/residential/new-homes-remodels" },
  },
]

function Services() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="What we do"
            title="From a quick fix to a whole new system."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <Tabs defaultValue="repair" orientation="vertical" className="mt-12 flex-col gap-8 lg:flex-row lg:gap-12">
            <TabsList
              variant="line"
              className="w-full flex-row! justify-start! gap-2 overflow-x-auto p-0 lg:w-72 lg:shrink-0 lg:flex-col!"
            >
              {services.map(({ value, icon: Icon, label }) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="h-auto shrink-0 justify-start! gap-3 rounded-xl border-ink-border! px-4 py-3 text-base font-semibold text-ink-muted after:hidden hover:text-ink-foreground data-active:border-brand! data-active:bg-white/10! data-active:text-ink-foreground lg:w-full lg:py-4"
                >
                  <Icon className="size-5! text-brand-light" /> {label}
                </TabsTrigger>
              ))}
            </TabsList>

            {services.map((service) => (
              <TabsContent
                key={service.value}
                value={service.value}
                className="rounded-2xl border border-ink-border bg-white/5 p-8 text-base lg:p-10"
              >
                <h3 className="text-2xl font-bold sm:text-3xl">{service.title}</h3>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted">{service.body}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                  {service.points.map((point, i) => (
                    <li key={point} className="flex gap-3 rounded-xl bg-white/5 p-4">
                      <Check className="mt-0.5 size-5 shrink-0 text-brand-light" />
                      <span>
                        {service.pointsTbd === i ? (
                          <Tbd note="Which brands MRI services (content question 7)">{point}</Tbd>
                        ) : (
                          point
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                {service.link && (
                  <Link
                    href={service.link.href}
                    className="mt-8 inline-flex items-center gap-1 font-semibold text-brand-light hover:underline"
                  >
                    {service.link.title} <ArrowRight className="size-4" />
                  </Link>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Before you call: a homeowner checklist, then symptoms as chips.     */
/* ------------------------------------------------------------------ */

const checks = [
  { icon: ThermometerSun, title: "Check the thermostat", body: "Make sure it's set to Cool and a few degrees below room temperature, and replace the batteries if the screen is blank." },
  { icon: Power, title: "Check the breakers", body: "Look for a tripped breaker for the furnace or the outdoor unit, and make sure the furnace's power switch is on." },
  { icon: Wind, title: "Replace the filter", body: "A clogged filter chokes airflow and can make the system freeze up. It's the most common cause of weak cooling." },
  { icon: SunMedium, title: "Clear the outdoor unit", body: "Trim back plants and clear leaves or grass clippings so the condenser can breathe." },
]

const symptoms = [
  { icon: Wind, label: "Warm air from the vents" },
  { icon: Snowflake, label: "Ice on the lines or coil" },
  { icon: Droplets, label: "Water pooling near the furnace" },
  { icon: Volume2, label: "Buzzing, banging or grinding" },
  { icon: Zap, label: "Breaker keeps tripping" },
  { icon: Gauge, label: "Runs constantly but can't keep up" },
  { icon: Fan, label: "Outdoor fan isn't spinning" },
  { icon: ThermometerSun, label: "Higher bills, same usage" },
]

function BeforeYouCall() {
  return (
    <section id="before-you-call" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="A/C not cooling?"
            title="Try these four things before you call."
            description="A few quick checks can save you a service call. If none of them help, we're a phone call away."
          />
          <a
            href={company.phoneHref}
            className={cn(
              buttonVariants({ size: "lg" }),
              // Long label: allowed to wrap on narrow phones instead of overflowing.
              "mt-8 h-auto min-h-12 max-w-full px-6 py-2.5 text-base font-semibold whitespace-normal",
            )}
          >
            <Phone /> Still not cooling? Call {company.phone}
          </a>
        </Reveal>

        <ol className="space-y-4">
          {checks.map(({ icon: Icon, title, body }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={0.06 * i}
              className="flex gap-5 rounded-2xl border bg-card p-5 sm:p-6"
            >
              <span className="relative flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-subtle text-brand">
                <Icon className="size-5" />
                <span className="absolute -top-2 -left-2 flex size-6 items-center justify-center rounded-full bg-ink text-xs font-bold text-ink-foreground">
                  {i + 1}
                </span>
              </span>
              <span>
                <span className="block text-lg font-bold">{title}</span>
                <span className="mt-1 block leading-relaxed text-muted-foreground">{body}</span>
              </span>
            </Reveal>
          ))}
        </ol>
      </div>

      <Reveal delay={0.1} className="mt-16 rounded-2xl bg-muted/70 p-8 lg:p-10">
        <h3 className="text-xl font-bold">Time to call a pro if you notice:</h3>
        <ul className="mt-6 flex flex-wrap gap-3">
          {symptoms.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm font-medium"
            >
              <Icon className="size-4 text-brand" /> {label}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          If you see ice, turn the system off at the thermostat and let it thaw. Running it frozen can damage the
          compressor.
        </p>
      </Reveal>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Seasons: a 12-month strip showing when to service what.             */
/* ------------------------------------------------------------------ */

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const acTuneUp = new Set([2, 3, 4]) // Mar–May
const furnaceTuneUp = new Set([8, 9, 10]) // Sep–Nov
const coolingSeason = new Set([5, 6, 7]) // Jun–Aug

function Seasons() {
  return (
    <section className="border-y bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Plan ahead"
            title="Book your A/C tune-up in spring."
            description="Schedule before the first heat wave and you'll beat the rush, and catch problems before you need the air most."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <ol className="mt-12 grid grid-cols-6 gap-1.5 sm:gap-2 lg:grid-cols-12">
            {months.map((month, i) => (
              <li
                key={month}
                className={cn(
                  "flex h-20 flex-col items-center justify-end rounded-lg pb-3 text-sm font-semibold sm:h-24",
                  acTuneUp.has(i) && "bg-brand text-brand-foreground",
                  coolingSeason.has(i) && "bg-brand-subtle text-brand",
                  furnaceTuneUp.has(i) && "bg-ink text-ink-foreground",
                  !acTuneUp.has(i) && !coolingSeason.has(i) && !furnaceTuneUp.has(i) && "bg-background text-muted-foreground"
                )}
              >
                {acTuneUp.has(i) && <Snowflake className="mb-auto mt-3 size-4" />}
                {coolingSeason.has(i) && <SunMedium className="mb-auto mt-3 size-4" />}
                {furnaceTuneUp.has(i) && <Flame className="mb-auto mt-3 size-4" />}
                {month}
              </li>
            ))}
          </ol>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium">
            <li className="flex items-center gap-2">
              <span className="size-3 rounded-sm bg-brand" /> A/C tune-up
            </li>
            <li className="flex items-center gap-2">
              <span className="size-3 rounded-sm bg-brand-subtle ring-1 ring-brand/30" /> Peak cooling season
            </li>
            <li className="flex items-center gap-2">
              <span className="size-3 rounded-sm bg-ink" />
              <Link href="/residential/heating" className="hover:underline">
                Furnace tune-up
              </Link>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 text-center">
          <Link
            href="/maintenance-plans"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-auto min-h-12 max-w-full bg-background px-6 py-2.5 text-base font-semibold whitespace-normal",
            )}
          >
            Get both on a maintenance plan <ArrowRight />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Whole home: cooling as part of one Lennox system, plus money.        */
/* ------------------------------------------------------------------ */

const related = [
  {
    icon: Flame,
    title: "Heating",
    body: "Your A/C shares a blower and ductwork with your furnace. Replacing both together often saves money.",
    href: "/residential/heating",
  },
  {
    icon: Wind,
    title: "Indoor air quality",
    body: "Lennox Healthy Climate® filtration and humidity control, built into the same system.",
    href: "/residential/indoor-air-quality",
  },
]

function WholeHome() {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-20 sm:px-6 lg:grid-cols-3 lg:px-8 lg:py-28">
      <Reveal className="flex flex-col justify-center lg:pr-6">
        <SectionHeading
          eyebrow="One system"
          title="Better together."
          description="Lennox heating, cooling and air quality products are designed to work as one integrated system: consistent temperatures, balanced humidity and cleaner air."
        />
      </Reveal>

      {related.map(({ icon: Icon, title, body, href }, i) => (
        <Reveal key={title} delay={0.08 * (i + 1)} className="flex">
          <Link
            href={href}
            className="group flex flex-1 flex-col rounded-2xl border p-8 transition-colors hover:border-brand/40 hover:bg-brand-subtle"
          >
            <Icon className="size-8 text-brand" />
            <h3 className="mt-6 text-2xl font-bold">{title}</h3>
            <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{body}</p>
            <span className="mt-6 inline-flex items-center gap-1 font-semibold text-brand">
              Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </Reveal>
      ))}

      <Reveal delay={0.1} className="lg:col-span-3">
        <div className="flex flex-col gap-6 rounded-2xl bg-ink p-8 text-ink-foreground md:flex-row md:items-center lg:p-10">
          <div className="flex-1">
            <h3 className="text-2xl font-bold">Rebates &amp; financing on a new air conditioner</h3>
            <p className="mt-2 text-ink-muted">
              We help you find Energy Star equipment that qualifies for rebates and fill out the paperwork for you.
              Financing options{" "}
              <Tbd note="Current financing partner and terms (content question 15)">details TBD</Tbd>.
            </p>
          </div>
          <Link href="/financing" className={cn(buttonVariants({ size: "lg" }), "h-12 px-6 text-base font-semibold")}>
            Financing &amp; rebates <ArrowRight />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* FAQ: two columns, questions beside a sticky estimate card.          */
/* ------------------------------------------------------------------ */

// TODO(MRI): add "Do you install ductless mini-splits?" if offered (content question 5).
const faqs: Faq[] = [
  {
    question: "How long does a central air conditioner last?",
    answer:
      "Most central air conditioners last around 15 years with regular maintenance. If yours is older than that, needs frequent repairs or struggles to keep up, it's worth comparing the cost of a replacement.",
  },
  {
    question: "Why is my air conditioner running but not cooling?",
    answer:
      "Common causes include a dirty filter, a tripped breaker for the outdoor unit, a frozen coil, low refrigerant from a leak, or a failed capacitor or fan motor. Check the thermostat, breakers and filter first. If that doesn't fix it, give us a call.",
  },
  {
    question: "Should I replace my furnace and air conditioner at the same time?",
    answer:
      "Often, yes. The two share a blower and ductwork, and matched systems run more efficiently. If one is near the end of its life, replacing both together can save on installation costs. We'll walk you through the options either way.",
  },
  {
    question: "Do you offer free estimates on a new air conditioner?",
    answer:
      "Yes. We'll set up a convenient time to look at your home and give you a free estimate on a new cooling system or on upgrading your existing one.",
  },
  {
    question: "How often should my A/C be serviced?",
    answer:
      "Once a year, ideally in spring before the cooling season. A tune-up keeps the system efficient, extends its life and helps prevent mid-summer breakdowns.",
  },
]

function Questions() {
  return (
    <section className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:gap-16 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Cooling questions, answered." />
          <FaqList faqs={faqs} className="mt-10" />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border bg-background p-8 shadow-sm lg:sticky lg:top-28">
            <Snowflake className="size-8 text-brand" />
            <h3 className="mt-5 text-2xl font-bold">Thinking about a new system?</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              We&apos;ll come out, assess your home and give you a free, no-pressure estimate.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link href={estimateHref} className={cn(buttonVariants({ size: "lg" }), "h-12 text-base font-semibold")}>
                <ClipboardList /> Request a Free Estimate
              </Link>
              <a
                href={company.phoneHref}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 text-base font-semibold")}
              >
                <Phone className="text-brand" /> {company.phone}
              </a>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Office hours {company.hours}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
