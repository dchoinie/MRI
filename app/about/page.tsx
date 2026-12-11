import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  DraftingCompass,
  Handshake,
  HardHat,
  Landmark,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";

import officeImage from "@/public/mri-office.jpg";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading, Tbd } from "@/components/site/section-heading";
import { company } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About MRI",
  description:
    "Mechanical Resources, Inc. is a Mankato plumbing, heating and cooling contractor focused on long-term relationships with homeowners, businesses and general contractors. Licensed, bonded and insured, with award-winning safety.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <Story />
      <Credentials />
      <Safety />
      <Brands />
      <People />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Header: the building photo, with a short in-page nav overlapping.     */
/* ------------------------------------------------------------------ */

const sections = [
  { id: "story", title: "Our story" },
  { id: "credentials", title: "Credentials" },
  { id: "safety", title: "Safety & awards" },
  { id: "brands", title: "Brands" },
];

function Header() {
  return (
    <PageHeader
      current="About"
      eyebrow="About MRI"
      icon={MapPin}
      title={
        <>
          Your Mankato mechanical contractor since{" "}
          <Tbd note="Founding year (content question 1)">[year]</Tbd>.
        </>
      }
      description="Mechanical Resources, Inc. knows every side of mechanical contracting, from a homeowner's furnace to a new school, and we manage every job, big or small, in a timely, professional manner."
      actions={[
        { label: "Meet the Team", href: "/about/team", icon: Users },
        { label: "Contact Us", href: "/contact", icon: ArrowRight, variant: "outline" },
      ]}
      image={officeImage}
      imageAlt={`The MRI building at ${company.address.street}, ${company.address.city}`}
      imagePosition="60% center"
      overlap={
        <nav aria-label="On this page" className="overflow-x-auto rounded-2xl border bg-background shadow-xl">
          <ul className="flex min-w-max divide-x">
            {sections.map((s, i) => (
              <li key={s.id} className="flex-1">
                <a
                  href={`#${s.id}`}
                  className="flex items-center gap-3 px-6 py-5 font-semibold transition-colors hover:bg-muted/60 hover:text-brand lg:px-8"
                >
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  {s.title}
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
/* Story: editorial two-column with a pull statement and values.        */
/* ------------------------------------------------------------------ */

const values = [
  {
    icon: Handshake,
    title: "You're the priority",
    body: "We build long-term relationships with homeowners, businesses and contractors through professional work and real communication.",
  },
  {
    icon: BadgeCheck,
    title: "Quality, start to finish",
    body: "Quality work ethic, quality communication and a quality final product. That's how we've earned our reputation with area contractors.",
  },
  {
    icon: DraftingCompass,
    title: "Complete solutions",
    body: "Design-build is one of our specialties: comprehensive solutions from the beginning of a project to the end, fitted to your needs and budget.",
  },
];

function Story() {
  return (
    <section id="story" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-24 pb-20 sm:px-6 lg:px-8 lg:pt-32 lg:pb-28">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal>
          <p className="text-sm font-semibold tracking-wider text-brand uppercase">Our story</p>
          <p className="mt-4 font-heading text-3xl leading-tight font-extrabold text-balance sm:text-4xl">
            Quality product. Quality project. A partner you can call for the next one, too.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            Mechanical Resources, Inc. offers the total package for plumbing, heating and air
            conditioning, for homeowners, businesses and general contractors across the
            Mankato area. We take great pride in an efficient, timely and professional job.
          </p>
          <p>
            <Tbd note="How the company started, in MRI's words (content question 2)">
              How MRI got started and what makes the company different, in MRI&apos;s own words.
            </Tbd>
          </p>
          <p>
            Today we work from our shop at {company.address.street} in {company.address.city},
            serving everyone from a family with a cold house to the region&apos;s schools,
            clinics, stores and churches.
          </p>
        </Reveal>
      </div>

      <ul className="mt-16 grid gap-6 md:grid-cols-3">
        {values.map(({ icon: Icon, title, body }, i) => (
          <Reveal as="li" key={title} delay={0.06 * i} className="border-t-2 border-brand pt-6">
            <Icon className="size-6 text-brand" />
            <h3 className="mt-4 text-xl font-bold">{title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Credentials: badge-style tiles on a muted band.                       */
/* ------------------------------------------------------------------ */

// TODO(MRI): licence numbers, Master Plumber, NATE, BBB status (content questions 11–12).
const credentials = [
  { icon: ShieldCheck, title: "Licensed, Bonded & Insured", body: "Licensed plumbers and full coverage on every job." },
  { icon: Award, title: "Lennox Authorized Dealer", body: "Lennox furnaces, heat pumps, air conditioners and Healthy Climate® products." },
  { icon: BookOpen, title: "Continuing education", body: "Our managers complete continuing education every year through trade organizations." },
  { icon: Landmark, title: "Licences & memberships", body: "State licence numbers and trade memberships.", tbd: true },
];

function Credentials() {
  return (
    <section id="credentials" className="scroll-mt-24 bg-muted/60">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading eyebrow="Credentials" title="Qualified for the work we do." />
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map(({ icon: Icon, title, body, tbd }, i) => (
            <Reveal as="li" key={title} delay={0.05 * i} className="flex flex-col items-center rounded-2xl bg-background p-8 text-center shadow-sm">
              <span className="flex size-16 items-center justify-center rounded-full border-4 border-brand-subtle bg-brand text-brand-foreground">
                <Icon className="size-7" />
              </span>
              <h3 className="mt-5 font-bold">
                {tbd ? <Tbd note="Licences and memberships (content questions 11 and 13)">{title}</Tbd> : title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Safety: dark band, the old Safety page copy reused.                   */
/* ------------------------------------------------------------------ */

function Safety() {
  return (
    <section id="safety" className="scroll-mt-24 bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:px-8 lg:py-28">
        <Reveal>
          <HardHat className="size-10 text-brand-light" />
          <p className="mt-6 text-sm font-semibold tracking-wider text-brand-light uppercase">Safety &amp; awards</p>
          <h2 className="mt-3 text-4xl leading-tight font-extrabold sm:text-5xl">
            Attention to detail keeps our people safe.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">
            It&apos;s also what improves the quality of our work. Our commitment to safety
            protects our most valuable asset, our people, as well as our customers&apos;
            property and people.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: "Step Award", org: "Associated Builders & Contractors" },
              { title: "Platinum Step Award", org: "Associated Builders & Contractors" },
            ].map((award) => (
              <div key={award.title} className="rounded-2xl border border-ink-border bg-white/5 p-6">
                <Award className="size-7 text-brand-light" />
                <p className="mt-4 font-heading text-xl font-bold">{award.title}</p>
                <p className="mt-1 text-sm text-ink-muted">{award.org}</p>
                <p className="mt-3 text-xs text-ink-muted">
                  <Tbd note="Year awarded (content question 13)">Year TBD</Tbd>
                </p>
              </div>
            ))}
          </div>
          <div className="space-y-4 leading-relaxed text-ink-muted">
            <p>
              The goal of our safety program is to keep every MRI employee from being injured. To
              get there, we evaluate the solutions available to eliminate or reduce hazards and
              put the best one in place on each project.
            </p>
            <p>
              We take a proactive approach, constantly working to improve our management skills,
              work practices and equipment, and we&apos;ve applied for and been awarded State of
              Minnesota safety grants for education and equipment.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Brands: a definition list from the old Products page.                 */
/* ------------------------------------------------------------------ */

// Swap each wordmark for the manufacturer's official logo later (content plan §4).
const brands = [
  { name: "Lennox", body: "Furnaces, heat pumps, air conditioners and Healthy Climate® indoor air quality products.", note: "Authorized dealer", href: "/residential/heating" },
  { name: "Kohler", body: "A full line of fixtures, faucets, valves, sinks, showers, baths, whirlpools and accessories.", href: "/residential/plumbing" },
  { name: "Moen", body: "Quality faucets, valves, sinks and accessories.", href: "/residential/plumbing" },
  { name: "Delta", body: "Quality faucets, valves and accessories.", href: "/residential/plumbing" },
  { name: "A.O. Smith", body: "Quality residential and commercial water heaters.", href: "/residential/water-heaters" },
  { name: "State", body: "Quality residential and commercial water heaters.", href: "/residential/water-heaters" },
  { name: "Uponor", body: "In-floor heating systems and PEX plumbing systems (formerly Wirsbo).", href: "/residential/radiant-heating" },
];

function Brands() {
  return (
    <section id="brands" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Brands"
          title="Products we stand behind."
          description="We install quality products from manufacturers we trust, and many Energy Star models qualify for rebates."
        />
      </Reveal>
      <Reveal delay={0.1}>
        <ul className="mt-12 divide-y border-y">
          {brands.map((brand) => (
            <li key={brand.name}>
              <Link
                href={brand.href}
                className="group grid items-baseline gap-2 py-6 transition-colors hover:bg-muted/40 sm:grid-cols-[14rem_1fr_auto] sm:gap-8 sm:px-4"
              >
                <span className="font-heading text-2xl font-extrabold group-hover:text-brand">
                  {brand.name}
                  {brand.note && (
                    <span className="ml-3 align-middle text-xs font-semibold tracking-wider text-brand uppercase">
                      {brand.note}
                    </span>
                  )}
                </span>
                <span className="leading-relaxed text-muted-foreground">{brand.body}</span>
                <ArrowRight className="hidden size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand sm:block" />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* People: lead into the team page.                                      */
/* ------------------------------------------------------------------ */

function People() {
  return (
    <section className="border-t bg-brand-subtle">
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center lg:px-8 lg:py-20">
        <div className="flex-1">
          <h2 className="text-3xl font-bold sm:text-4xl">Meet the people behind MRI.</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            Our managers bring decades of hands-on plumbing, HVAC and estimating experience to
            every job.
          </p>
        </div>
        <Link href="/about/team" className={cn(buttonVariants({ size: "lg" }), "h-12 w-fit px-6 text-base font-semibold")}>
          <Users /> Meet the Team
        </Link>
      </Reveal>
    </section>
  );
}
