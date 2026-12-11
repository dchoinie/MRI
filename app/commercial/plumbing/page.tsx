import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  DraftingCompass,
  Droplets,
  Fan,
  FileUp,
  Flame,
  HardHat,
  Heater,
  MessageSquare,
  Pipette,
  ShowerHead,
  Wrench,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading, Tbd } from "@/components/site/section-heading";
import { company } from "@/lib/site-config";
import { projectSectors } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/site/json-ld";
import { PageTransition } from "@/components/site/page-transition";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/commercial/plumbing");

const bidHref = "/commercial/request-a-bid";

export default function CommercialPlumbingPage() {
  return (
    <PageTransition>
      <JsonLd data={serviceJsonLd("/commercial/plumbing")} />
      <Header />
      <Scope />
      <ProjectTypes />
      <Sectors />
      <Partnership />
      <Safety />
      <Related />
    </PageTransition>
  );
}

/* ------------------------------------------------------------------ */
/* Header: commercial variant, with a drawing title block as the aside. */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <PageHeader
      variant="commercial"
      crumbs={[
        { title: "Home", href: "/" },
        { title: "Commercial", href: "/commercial" },
      ]}
      current="Plumbing"
      eyebrow="Plumbing"
      icon={Droplets}
      title="Commercial plumbing, built to spec and on schedule."
      description="Plumbing for new construction, remodels and additions across Southern Minnesota. We partner with general contractors, owners and property managers from bid to closeout."
      actions={[
        { label: "Request a Bid", href: bidHref, icon: FileUp },
        { label: "View Projects", href: "/commercial/projects", icon: Building2, variant: "outline" },
      ]}
      stats={[
        { value: company.clientsServed, label: "Commercial clients" },
        { value: projectSectors.length, label: "Sectors served" },
        { value: "Design-build", label: "Specialty" },
        { value: "ABC Platinum", label: "Safety award" },
      ]}
      aside={<TitleBlock />}
    />
  );
}

/** Styled like the title block in the corner of a construction drawing. */
function TitleBlock() {
  const rows = [
    { label: "Scope", value: "Domestic water · Waste & vent · Fixtures · Equipment" },
    { label: "Projects", value: "New construction · Remodels · Additions" },
    { label: "Delivery", value: "Plan & spec or design-build" },
    { label: "Area", value: "Mankato & Southern Minnesota" },
  ];

  return (
    <div className="border border-ink-border bg-ink/80 font-mono text-sm backdrop-blur">
      <div className="flex items-center justify-between border-b border-ink-border px-5 py-3">
        <span className="text-xs tracking-widest text-ink-muted uppercase">Sheet P-001</span>
        <span className="text-xs tracking-widest text-brand-light uppercase">Plumbing</span>
      </div>
      <dl>
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[6.5rem_1fr] border-b border-ink-border">
            <dt className="border-r border-ink-border px-5 py-3.5 text-xs tracking-widest text-ink-muted uppercase">
              {row.label}
            </dt>
            <dd className="px-5 py-3.5 text-ink-foreground">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex items-center gap-4 px-5 py-4">
        <span className="flex size-10 items-center justify-center bg-brand font-sans text-sm font-extrabold">
          MRI
        </span>
        <span className="text-xs leading-relaxed text-ink-muted">
          {company.name}
          <br />
          {company.address.street}, {company.address.city}, {company.address.state}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Scope: systems we install, as a ruled spec list.                     */
/* ------------------------------------------------------------------ */

// TODO(MRI): confirm commercial plumbing scope, e.g. gas piping, backflow, medical gas (content question 5).
const scope = [
  {
    icon: Droplets,
    title: "Domestic water",
    body: "Hot and cold water distribution, mains, risers and branch piping.",
  },
  {
    icon: Pipette,
    title: "Sanitary waste & vent",
    body: "Underground and above-ground waste, vent and drainage systems.",
  },
  {
    icon: ShowerHead,
    title: "Fixtures",
    body: "Restrooms, break rooms, commercial kitchens and specialty fixtures from Kohler, Moen and Delta.",
  },
  {
    icon: Heater,
    title: "Water heating",
    body: "Commercial water heaters from A.O. Smith and State, sized for the building's demand.",
  },
  {
    icon: Flame,
    title: "Natural gas piping",
    body: "Gas distribution to mechanical equipment, kitchens and appliances.",
    tbd: true,
  },
  {
    icon: Wrench,
    title: "Backflow prevention",
    body: "Installation and testing of backflow assemblies to protect the water supply.",
    tbd: true,
  },
];

function Scope() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Scope of work"
            title="Every system below the finish line."
            description="From underground rough-in to the last fixture, our crews install complete plumbing systems for commercial buildings."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="grid border-t sm:grid-cols-2">
            {scope.map(({ icon: Icon, title, body, tbd }) => (
              <div key={title} className="flex gap-4 border-b py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8">
                <Icon className="mt-1 size-5 shrink-0 text-brand" />
                <div>
                  <dt className="font-bold">
                    {tbd ? (
                      <Tbd note="Confirm MRI does this commercially (content question 5)">{title}</Tbd>
                    ) : (
                      title
                    )}
                  </dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">{body}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Project types: three outlined-number columns on a muted band.        */
/* ------------------------------------------------------------------ */

const types = [
  {
    title: "New construction",
    body: "Complete plumbing systems for new buildings, coordinated with the GC and the other trades from the first pour.",
  },
  {
    title: "Remodels & tenant finish",
    body: "Reworking plumbing in occupied and existing buildings, including tenant build-outs in malls, offices and clinics.",
  },
  {
    title: "Additions",
    body: "Extending existing systems to new wings and expansions without disrupting the building already in use.",
  },
];

function ProjectTypes() {
  return (
    <section className="border-y bg-muted/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-3 lg:px-8 lg:py-24">
        {types.map((type, i) => (
          <Reveal key={type.title} delay={0.08 * i}>
            <span
              aria-hidden
              className="font-heading text-7xl leading-none font-extrabold text-transparent [-webkit-text-stroke:1.5px_var(--brand)]"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-2xl font-bold">{type.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{type.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sectors: a ledger of sectors with sample clients from the portfolio. */
/* ------------------------------------------------------------------ */

function Sectors() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <SectionHeading
            eyebrow="Sectors"
            title="Trusted across Southern Minnesota."
            description="A sample of the businesses and institutions we've worked with."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            href="/commercial/projects"
            className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"
          >
            See all projects <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <ul className="mt-12 border-t">
          {projectSectors.map((sector) => {
            const sample = [
              ...sector.clients.filter((c) => c.featured),
              ...sector.clients.filter((c) => !c.featured),
            ].slice(0, 3);
            return (
              <li key={sector.slug}>
                <Link
                  href={`/commercial/projects?sector=${sector.slug}#directory`}
                  className="group grid items-center gap-2 border-b py-5 transition-colors hover:bg-muted/40 md:grid-cols-[14rem_5rem_1fr_auto] md:gap-6 md:px-4"
                >
                  <span className="font-heading text-xl font-bold group-hover:text-brand">
                    {sector.name}
                  </span>
                  <span className="font-mono text-sm text-muted-foreground">
                    {String(sector.clients.length).padStart(2, "0")} clients
                  </span>
                  <span className="text-muted-foreground">
                    {sample.map((c) => c.name).join(" · ")}
                  </span>
                  <ArrowRight className="hidden size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand md:block" />
                </Link>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Partnership: three "quality" words, then the bid-to-closeout steps.  */
/* ------------------------------------------------------------------ */

const qualities = [
  { word: "Work ethic", body: "Crews that show up, stay on task and respect your schedule." },
  { word: "Communication", body: "Clear answers, early warnings and no surprises at closeout." },
  { word: "Final product", body: "Clean, code-compliant installations that pass inspection." },
];

const bidSteps = [
  { icon: FileUp, title: "Send plans & specs", body: "Upload drawings through our bid form." },
  { icon: ClipboardCheck, title: "Review & bid", body: "We take off the job and submit a detailed bid." },
  { icon: MessageSquare, title: "Coordinate", body: "We work the schedule with you and the other trades." },
  { icon: HardHat, title: "Install & inspect", body: "Rough-in, trim and inspections, done right." },
  { icon: Building2, title: "Closeout", body: "Start-up, punch list and turnover documents." },
];

function Partnership() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="For general contractors"
            title="Relationships built on quality."
            description="We take pride in our working relationships with area general contractors, earned over many years of:"
          />
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden border border-ink-border bg-ink-border md:grid-cols-3">
          {qualities.map((q, i) => (
            <Reveal key={q.word} delay={0.08 * i} className="bg-ink p-8">
              <p className="font-mono text-xs tracking-widest text-brand-light uppercase">Quality</p>
              <p className="mt-2 font-heading text-3xl font-extrabold">{q.word}</p>
              <p className="mt-3 leading-relaxed text-ink-muted">{q.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-16 font-mono text-xs tracking-widest text-ink-muted uppercase">
            Bid to closeout
          </p>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {bidSteps.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="relative border-t-2 border-brand pt-5">
                <span className="font-mono text-xs text-ink-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon className="mt-3 size-6 text-brand-light" />
                <p className="mt-3 font-bold">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{body}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.15}>
          <Link
            href={bidHref}
            className={cn(buttonVariants({ size: "lg" }), "mt-12 h-12 px-6 text-base font-semibold")}
          >
            <FileUp /> Request a Bid
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Safety: awards and grants from the old Safety page.                  */
/* ------------------------------------------------------------------ */

function Safety() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <div className="grid items-center gap-10 rounded-3xl border p-8 sm:p-12 lg:grid-cols-[auto_1fr_auto] lg:gap-12">
          <span className="flex size-20 items-center justify-center rounded-2xl bg-brand text-brand-foreground">
            <HardHat className="size-10" />
          </span>
          <div>
            <p className="text-sm font-semibold tracking-wider text-brand uppercase">
              Safety on every jobsite
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Award-winning safety, protecting your people and property.
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              Associated Builders &amp; Contractors has recognized our safety program with its
              Step and Platinum Step awards, and we&apos;ve earned State of Minnesota safety
              grants for training and equipment.{" "}
              <Tbd note="Years of the awards (content question 13)">Award years TBD</Tbd>
            </p>
          </div>
          <Link
            href="/about#safety"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 w-fit px-6 text-base font-semibold",
            )}
          >
            Our safety program <ArrowRight />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Related commercial services.                                         */
/* ------------------------------------------------------------------ */

const related = [
  { icon: Fan, title: "Commercial HVAC", body: "Install, replace & retrofit", href: "/commercial/hvac" },
  { icon: DraftingCompass, title: "Design-Build", body: "Start-to-finish solutions", href: "/commercial/design-build" },
  { icon: ClipboardCheck, title: "Service Agreements", body: "Preventive maintenance", href: "/commercial/service-agreements" },
  { icon: Building2, title: "Projects", body: "Schools, health care, retail & more", href: "/commercial/projects" },
];

function Related() {
  return (
    <section className="border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          More commercial services
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map(({ icon: Icon, title, body, href }, i) => (
            <Reveal as="li" key={href} delay={0.05 * i} className="flex">
              <Link
                href={href}
                className="group flex flex-1 flex-col border bg-background p-6 transition-colors hover:border-brand/40"
              >
                <Icon className="size-6 text-brand" />
                <span className="mt-4 font-bold group-hover:text-brand">{title}</span>
                <span className="text-sm text-muted-foreground">{body}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
