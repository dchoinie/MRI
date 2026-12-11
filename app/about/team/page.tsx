import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardList,
  GraduationCap,
  HardHat,
  Phone,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading, Tbd } from "@/components/site/section-heading";
import { company, estimateHref } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the managers behind Mechanical Resources, Inc. in Mankato, MN: decades of plumbing, HVAC, estimating and project management experience.",
};

/*
 * Bios from the current Management page (edited Jul 2026), lightly rewritten.
 * "Years in the trade" are rounded down from the start years in the old bios
 * (1992, 1997, 1984) as of 2026; update the figures each year or once MRI confirms.
 * TODO(MRI): confirm the current team, whether Tim Haley should be listed, any crew
 * to add, and real headshots (content questions 3–4, asset request 2).
 */
const team = [
  {
    name: "Pat Lease",
    role: "Owner",
    years: "30+",
    since: 1992,
    initials: "PL",
    focus: "Estimating & finance",
    icon: Calculator,
    bio: "Pat has worked in the financial side of mechanical contracting for more than three decades. He estimates all of the plumbing, in-floor heat and HVAC for our residential work and is active in our commercial quotes as well.",
    credentials: [
      { icon: GraduationCap, label: "B.S., Accounting & Finance, Minnesota State University, Mankato" },
      { icon: BookOpen, label: "Annual continuing education through trade organizations" },
    ],
  },
  {
    name: "Joe Kratzke",
    role: "Sales / Project Manager",
    years: "25+",
    since: 1997,
    initials: "JK",
    focus: "Projects & maintenance agreements",
    icon: ClipboardList,
    bio: "Joe puts his mechanical knowledge and customer service skills to work promoting our preventive maintenance agreements. He also estimates commercial plumbing projects and residential plumbing and HVAC projects.",
    credentials: [
      { icon: GraduationCap, label: "B.S., Construction Management, Minnesota State University, Mankato" },
      { icon: BookOpen, label: "Annual continuing education through trade organizations" },
    ],
  },
  {
    name: "Tim Tester",
    role: "Service Manager",
    years: "40+",
    since: 1984,
    initials: "TT",
    focus: "Plumbing & HVAC service",
    icon: Wrench,
    bio: "Tim has worked in plumbing and HVAC service for four decades and has the experience to handle any plumbing or HVAC call. He strives to give every customer the quality workmanship they deserve.",
    credentials: [
      { icon: ShieldCheck, label: "Licensed plumber" },
      { icon: BookOpen, label: "Annual continuing education through trade organizations" },
    ],
  },
];

export default function TeamPage() {
  return (
    <>
      <Header />
      <Leadership />
      <Crew />
      <Closing />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Header: the aside is a combined-experience tally.                      */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <PageHeader
      crumbs={[
        { title: "Home", href: "/" },
        { title: "About", href: "/about" },
      ]}
      current="Our Team"
      eyebrow="Our team"
      icon={Users}
      title="Experienced people. Local roots."
      description="Our managers bring decades of hands-on plumbing, HVAC, estimating and project management experience, and every one of them keeps learning through annual continuing education."
      actions={[
        { label: "Request an Estimate", href: estimateHref, icon: ClipboardList },
        { label: `Call ${company.phone}`, href: company.phoneHref, icon: Phone, variant: "outline" },
      ]}
      aside={
        <div className="rounded-2xl border border-ink-border bg-white/5 p-6 backdrop-blur sm:p-8">
          <p className="text-sm font-semibold tracking-wider text-brand-light uppercase">
            Years in the trade
          </p>
          <p className="mt-2 font-heading text-6xl font-extrabold">100+</p>
          <p className="text-ink-muted">combined, across our management team</p>
          <ul className="mt-6 space-y-3">
            {team.map((person) => (
              <li key={person.name} className="flex items-center gap-4">
                <span className="w-28 shrink-0 text-sm font-semibold">{person.name}</span>
                <span className="h-2.5 flex-1 rounded-full bg-white/10">
                  <span
                    className="block h-full rounded-full bg-brand"
                    style={{ width: `${(Number.parseInt(person.years) / 40) * 100}%` }}
                  />
                </span>
                <span className="w-10 text-right font-mono text-sm text-ink-muted">{person.years}</span>
              </li>
            ))}
          </ul>
        </div>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* Leadership: alternating profile rows with an initials "headshot".     */
/* ------------------------------------------------------------------ */

function Leadership() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading eyebrow="Leadership" title="The people you'll talk to." />
      </Reveal>

      <ul className="mt-14 space-y-16 lg:space-y-20">
        {team.map((person, i) => {
          const Icon = person.icon;
          return (
            <Reveal
              as="li"
              key={person.name}
              className={cn(
                "grid items-center gap-8 md:grid-cols-[18rem_1fr] md:gap-12",
                i % 2 === 1 && "md:grid-cols-[1fr_18rem]",
              )}
            >
              {/* Stand-in until MRI sends headshots: initials on a brand panel. */}
              <div
                className={cn(
                  "relative flex aspect-4/5 w-full max-w-72 items-end overflow-hidden rounded-2xl bg-ink p-6 text-ink-foreground",
                  i % 2 === 1 && "md:order-last md:justify-self-end",
                )}
                role="img"
                aria-label={`Headshot coming soon: ${person.name}`}
              >
                <span
                  aria-hidden
                  className="absolute -top-6 -right-4 font-heading text-[9rem] leading-none font-extrabold text-white/5"
                >
                  {person.initials}
                </span>
                <div className="relative">
                  <span className="flex size-12 items-center justify-center rounded-lg bg-brand">
                    <Icon className="size-6" />
                  </span>
                  <p className="mt-4 text-sm text-ink-muted">{person.focus}</p>
                  <p className="font-heading text-4xl font-extrabold">{person.years}</p>
                  <p className="text-sm text-ink-muted">years in the trade</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold tracking-wider text-brand uppercase">{person.role}</p>
                <h3 className="mt-1 text-3xl font-extrabold sm:text-4xl">{person.name}</h3>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{person.bio}</p>
                <ul className="mt-6 space-y-2.5">
                  {person.credentials.map(({ icon: CredIcon, label }) => (
                    <li key={label} className="flex gap-3 text-sm">
                      <CredIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Crew: placeholder for field staff, plus a careers nudge.              */
/* ------------------------------------------------------------------ */

function Crew() {
  return (
    <section className="bg-muted/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="In the field"
            title="Licensed plumbers and HVAC technicians."
            description={
              <>
                The crews who show up at your door or your jobsite.{" "}
                <Tbd note="Crew members, team photo or headcount (content question 4)">
                  Crew details and photo TBD
                </Tbd>
              </>
            }
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-2xl border-2 border-dashed border-brand/40 bg-background p-8">
            <HardHat className="size-8 text-brand" />
            <h3 className="mt-5 text-2xl font-bold">Want to join the crew?</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              We&apos;re always interested in hearing from skilled plumbers and HVAC technicians.
            </p>
            {/* TODO(MRI): keep only if MRI wants a Careers page (feature question 5). */}
            <Link
              href="/careers"
              className="mt-5 inline-flex items-center gap-1 font-semibold text-brand hover:underline"
            >
              Careers at MRI <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing: link back to About.                                          */
/* ------------------------------------------------------------------ */

function Closing() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal className="flex flex-col gap-6 border-t pt-10 md:flex-row md:items-center md:justify-between">
        <p className="text-lg text-muted-foreground">
          Learn more about our story, credentials and safety record.
        </p>
        <Link
          href="/about"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 w-fit px-6 text-base font-semibold")}
        >
          About MRI <ArrowRight />
        </Link>
      </Reveal>
    </section>
  );
}
