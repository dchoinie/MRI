import Link from "next/link"
import { ArrowRight, CalendarCheck, Check, Percent } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Reveal } from "@/components/site/reveal"
import { Tbd } from "@/components/site/section-heading"
import { cn } from "@/lib/utils"

export function FinancingMaintenance() {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-28">
      <Reveal className="flex">
        <Card
          icon={Percent}
          eyebrow="Financing & Rebates"
          title="Make a new system affordable."
          points={[
            <>
              Financing options on new heating &amp; cooling systems{" "}
              <Tbd note="Current financing partner and terms (content question 15)">details TBD</Tbd>
            </>,
            "Help finding Energy Star products that qualify for rebates",
            "We fill out the rebate paperwork for you",
          ]}
          href="/financing"
          cta="Financing & rebates"
          className="bg-brand-subtle"
        />
      </Reveal>
      <Reveal delay={0.1} className="flex">
        <Card
          icon={CalendarCheck}
          eyebrow="Maintenance Plans"
          title="Keep it running at peak efficiency."
          points={[
            "Routine maintenance agreements for homes and businesses",
            "Catch small problems before they become costly repairs",
            <>
              Plan details &amp; pricing{" "}
              <Tbd note="What plans include and cost (content question 14)">TBD</Tbd>
            </>,
          ]}
          href="/maintenance-plans"
          cta="See maintenance plans"
          className="bg-muted"
        />
      </Reveal>
    </section>
  )
}

function Card({
  icon: Icon,
  eyebrow,
  title,
  points,
  href,
  cta,
  className,
}: {
  icon: typeof Percent
  eyebrow: string
  title: string
  points: React.ReactNode[]
  href: string
  cta: string
  className?: string
}) {
  return (
    <div className={cn("flex flex-1 flex-col rounded-2xl p-6 sm:p-10", className)}>
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-lg bg-brand text-brand-foreground">
          <Icon className="size-5" />
        </span>
        <p className="text-sm font-semibold tracking-wider text-brand uppercase">{eyebrow}</p>
      </div>
      <h2 className="mt-5 text-2xl font-bold sm:text-3xl">{title}</h2>
      <ul className="mt-5 space-y-3">
        {points.map((point, i) => (
          <li key={i} className="flex gap-3">
            <Check className="mt-0.5 size-5 shrink-0 text-brand" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-8 h-11 w-fit bg-background px-5 font-semibold")}
      >
        {cta} <ArrowRight />
      </Link>
    </div>
  )
}
