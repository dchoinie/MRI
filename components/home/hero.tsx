import Image from "next/image";
import Link from "next/link";
import { Award, ClipboardList, Phone, ShieldCheck, Siren } from "lucide-react";

import heroImage from "@/public/workers.jpg";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { Tbd } from "@/components/site/section-heading";
import { company, emergencyHref, estimateHref } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const trustPoints = [
  { icon: ShieldCheck, label: "Licensed, Bonded & Insured" },
  { icon: Award, label: "Lennox Authorized Dealer" },
  { icon: Siren, label: "24/7 Emergency Service" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft brand glow behind the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 size-[640px] rounded-full bg-brand/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8 lg:pt-20 lg:pb-24">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-sm font-medium text-muted-foreground">
            <span className="size-2 rounded-full bg-brand" />
            Mankato, MN · Residential &amp; Commercial
          </p>

          <h1 className="mt-6 text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
            Mankato&apos;s plumbing, heating &amp; cooling{" "}
            <span className="text-brand">experts.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            From a furnace that won&apos;t start to a brand-new commercial
            build, MRI delivers professional work and makes you the priority,
            for homeowners, businesses and contractors alike.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={estimateHref}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-13 px-7 text-base font-semibold",
              )}
            >
              <ClipboardList /> Request a Free Estimate
            </Link>
            <a
              href={company.phoneHref}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-13 px-7 text-base font-semibold",
              )}
            >
              <Phone className="text-brand" /> Call {company.phone}
            </a>
          </div>

          <ul className="mt-8 flex flex-col gap-x-6 gap-y-3 text-sm font-medium sm:flex-row sm:flex-wrap">
            {trustPoints.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="size-[18px] text-brand" />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl shadow-xl sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src={heroImage}
              alt="HVAC technician checking a Lennox air conditioner with a phone app"
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[70%_center]"
            />
          </div>

          {/* Floating cards */}
          <Link
            href={emergencyHref}
            className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-xl bg-ink p-4 pr-6 text-ink-foreground shadow-xl transition-transform hover:-translate-y-0.5 sm:-left-6"
          >
            <span className="flex size-11 items-center justify-center rounded-lg bg-brand">
              <Siren className="size-5" />
            </span>
            <span>
              <span className="block text-sm text-ink-muted">
                24/7 emergency service
              </span>
              <span className="font-heading text-lg font-bold">
                {company.emergencyPhone}
              </span>
            </span>
          </Link>
          <div className="absolute top-6 right-4 hidden rounded-xl border bg-background/95 p-4 shadow-lg backdrop-blur sm:block lg:-right-6">
            <p className="font-heading text-3xl font-extrabold text-brand">
              {company.clientsServed}
            </p>
            <p className="text-sm font-medium text-muted-foreground">
              commercial clients served
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const stats = [
  {
    value: <Tbd note="Founding year (content question 1)">XX+</Tbd>,
    label: "Years serving the Mankato area",
  },
  { value: company.clientsServed, label: "Commercial clients served" },
  { value: "24/7", label: "Emergency service" },
  { value: "Free", label: "Estimates on new systems" },
];

export function StatsStrip() {
  return (
    <section className="border-y bg-muted/60">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={cn(
              "px-4 py-8 text-center",
              i % 2 === 1 && "border-l",
              i >= 2 && "border-t lg:border-t-0",
              i === 2 && "lg:border-l",
            )}
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd className="font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
              {stat.value}
            </dd>
            <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
