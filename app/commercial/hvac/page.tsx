import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Check,
  Church,
  ClipboardCheck,
  Fan,
  FileUp,
  GraduationCap,
  Hotel,
  Layers,
  Phone,
  RefreshCw,
  Replace,
  ShoppingBag,
  Siren,
  Stethoscope,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading, Tbd } from "@/components/site/section-heading";
import { company } from "@/lib/site-config";
import { projectSectors } from "@/lib/projects";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Commercial HVAC Installation, Replacement & Retrofits in Mankato, MN",
  description:
    "Commercial heating, cooling and ventilation for schools, clinics, retail, restaurants, hotels and churches across Southern Minnesota. Installation, replacement, retrofits and service agreements from MRI.",
};

const bidHref = "/commercial/request-a-bid";

export default function CommercialHvacPage() {
  return (
    <>
      <Header />
      <Lifecycle />
      <Buildings />
      <Downtime />
      <Maintenance />
      <Closing />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Header: commercial variant with an equipment schedule as the aside.  */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <PageHeader
      variant="commercial"
      crumbs={[
        { title: "Home", href: "/" },
        { title: "Commercial", href: "/commercial" },
      ]}
      current="HVAC"
      eyebrow="HVAC"
      icon={Fan}
      title="Heating, cooling and ventilation for buildings that can't go down."
      description="Commercial HVAC installation, replacement and retrofits for schools, clinics, stores, restaurants and more, plus the service agreements that keep it all running."
      actions={[
        { label: "Request a Bid", href: bidHref, icon: FileUp },
        {
          label: "Emergency Service",
          href: company.emergencyPhoneHref,
          icon: Siren,
          variant: "outline",
        },
      ]}
      stats={[
        { value: company.clientsServed, label: "Commercial clients" },
        { value: "Lennox", label: "Authorized dealer" },
        { value: "24/7", label: "Emergency service" },
        { value: "Design-build", label: "Specialty" },
      ]}
      aside={<EquipmentSchedule />}
    />
  );
}

/** Styled like the equipment schedule on a mechanical drawing. */
// TODO(MRI): confirm the commercial equipment MRI installs and services (content question 5).
function EquipmentSchedule() {
  const rows = [
    { tag: "RTU", type: "Rooftop units", use: "Retail, offices" },
    { tag: "F/AC", type: "Split furnace & A/C", use: "Clinics, small commercial" },
    { tag: "MAU", type: "Make-up air", use: "Commercial kitchens" },
    { tag: "EF", type: "Exhaust fans", use: "Restrooms, kitchens" },
    { tag: "UH", type: "Unit heaters", use: "Warehouses, shops" },
    { tag: "RF", type: "Radiant floor heat", use: "Shops, garages" },
  ];

  return (
    <div className="border border-ink-border bg-ink/80 font-mono text-sm backdrop-blur">
      <div className="flex items-center justify-between border-b border-ink-border px-5 py-3">
        <span className="text-xs tracking-widest text-ink-muted uppercase">Sheet M-001</span>
        <span className="text-xs tracking-widest text-brand-light uppercase">Equipment schedule</span>
      </div>
      <table className="w-full text-left">
        <caption className="sr-only">Types of commercial HVAC equipment we install</caption>
        <thead>
          <tr className="border-b border-ink-border text-xs tracking-widest text-ink-muted uppercase">
            <th scope="col" className="px-5 py-2.5 font-medium">Tag</th>
            <th scope="col" className="px-3 py-2.5 font-medium">Equipment</th>
            <th scope="col" className="hidden px-5 py-2.5 font-medium sm:table-cell">Typical use</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.tag} className="border-b border-ink-border last:border-0">
              <td className="px-5 py-3 font-semibold text-brand-light">{row.tag}</td>
              <td className="px-3 py-3 text-ink-foreground">{row.type}</td>
              <td className="hidden px-5 py-3 text-ink-muted sm:table-cell">{row.use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lifecycle: install → maintain → retrofit → replace, as a loop.       */
/* ------------------------------------------------------------------ */

const stages = [
  {
    icon: Layers,
    title: "Install",
    body: "New systems for new buildings and additions, designed for the space and installed alongside the other trades.",
  },
  {
    icon: ClipboardCheck,
    title: "Maintain",
    body: "Scheduled preventive maintenance that keeps equipment efficient and catches failures before they happen.",
  },
  {
    icon: RefreshCw,
    title: "Retrofit",
    body: "Upgrading controls, ventilation or efficiency in an existing system when a tenant, code or energy goal changes.",
  },
  {
    icon: Replace,
    title: "Replace",
    body: "Swapping out equipment at the end of its life, planned and phased so the building keeps operating.",
  },
];

function Lifecycle() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Full lifecycle"
            title="One partner for the life of your equipment."
            description="We know every side of mechanical contracting, so the team that installs your system can maintain it, upgrade it and eventually replace it."
          />
          <dl className="mt-10 space-y-6">
            {stages.map(({ icon: Icon, title, body }, i) => (
              <div key={title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-brand font-mono text-sm font-bold text-brand">
                  {i + 1}
                </span>
                <div>
                  <dt className="flex items-center gap-2 text-lg font-bold">
                    <Icon className="size-4 text-brand" /> {title}
                  </dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">{body}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto w-full max-w-md">
          <LifecycleDiagram />
        </Reveal>
      </div>
    </section>
  );
}

/** Four stages around a circle with arrows, decorative companion to the list. */
function LifecycleDiagram() {
  const positions = [
    { x: 200, y: 40 },
    { x: 360, y: 200 },
    { x: 200, y: 360 },
    { x: 40, y: 200 },
  ];

  return (
    <svg viewBox="0 0 400 400" className="w-full" aria-hidden>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--brand)" />
        </marker>
      </defs>
      <circle cx="200" cy="200" r="160" fill="none" stroke="var(--border)" strokeWidth="2" strokeDasharray="6 8" />
      {/* Arcs between stages, each with an arrowhead */}
      {[
        "M 250 50 A 160 160 0 0 1 350 150",
        "M 350 250 A 160 160 0 0 1 250 350",
        "M 150 350 A 160 160 0 0 1 50 250",
        "M 50 150 A 160 160 0 0 1 150 50",
      ].map((d) => (
        <path key={d} d={d} fill="none" stroke="var(--brand)" strokeWidth="3" markerEnd="url(#arrow)" />
      ))}
      <circle cx="200" cy="200" r="92" fill="var(--brand-subtle)" />
      <text x="200" y="192" textAnchor="middle" className="fill-foreground font-heading text-[22px] font-extrabold">
        Your building
      </text>
      <text x="200" y="220" textAnchor="middle" className="fill-muted-foreground text-[14px]">
        one mechanical partner
      </text>
      {stages.map((stage, i) => (
        <g key={stage.title}>
          <circle cx={positions[i].x} cy={positions[i].y} r="34" fill="var(--ink)" />
          <text
            x={positions[i].x}
            y={positions[i].y + 5}
            textAnchor="middle"
            className="fill-white font-heading text-[13px] font-bold"
          >
            {stage.title}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Buildings: what each sector needs from its HVAC, with client counts. */
/* ------------------------------------------------------------------ */

const needs: Record<string, { icon: typeof Fan; need: string }> = {
  schools: { icon: GraduationCap, need: "Fresh air for full classrooms, quiet operation, and summer installs." },
  "health-care": { icon: Stethoscope, need: "Clean air, steady temperatures and systems that can't fail during patient hours." },
  retail: { icon: ShoppingBag, need: "Rooftop units, tenant build-outs and comfort for shoppers and staff." },
  commercial: { icon: Building2, need: "Zoned comfort for offices, shops and mixed-use buildings." },
  "hotels-apartments": { icon: Hotel, need: "Comfort in every unit and common areas that are always open." },
  restaurants: { icon: UtensilsCrossed, need: "Kitchen exhaust and make-up air that keep the dining room comfortable." },
  churches: { icon: Church, need: "Large spaces that fill up on schedule and sit empty in between." },
};

function Buildings() {
  return (
    <section className="bg-muted/60">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Building types"
            title="Every building breathes differently."
            description="We've worked across Southern Minnesota's schools, clinics, stores, restaurants and more, and we design around what each one needs."
          />
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projectSectors.map((sector, i) => {
            const info = needs[sector.slug];
            const Icon = info?.icon ?? Building2;
            return (
              <Reveal as="li" key={sector.slug} delay={0.04 * i} className="flex">
                <Link
                  href={`/commercial/projects?sector=${sector.slug}#directory`}
                  className={cn(
                    "group flex flex-1 flex-col border bg-background p-6 transition-colors hover:border-brand/40",
                    i === 0 && "lg:row-span-2 lg:bg-ink lg:text-ink-foreground lg:hover:border-brand",
                  )}
                >
                  <div className="flex items-start justify-between">
                    <Icon className={cn("size-7 text-brand", i === 0 && "lg:text-brand-light")} />
                    <span className="text-right">
                      <span className="block font-heading text-3xl font-extrabold">
                        {sector.clients.length}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-xs tracking-widest text-muted-foreground uppercase",
                          i === 0 && "lg:text-ink-muted",
                        )}
                      >
                        clients
                      </span>
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{sector.name}</h3>
                  <p
                    className={cn(
                      "mt-2 flex-1 leading-relaxed text-muted-foreground",
                      i === 0 && "lg:text-ink-muted",
                    )}
                  >
                    {info?.need}
                  </p>
                  <span
                    className={cn(
                      "mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand",
                      i === 0 && "lg:text-brand-light",
                    )}
                  >
                    View projects <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Downtime: working around a business that has to stay open.           */
/* ------------------------------------------------------------------ */

const downtime = [
  {
    icon: CalendarClock,
    title: "Scheduled around you",
    body: "Change-outs planned for off-hours, weekends or school breaks when the building is quiet.",
    tbd: true,
  },
  {
    icon: Layers,
    title: "Phased installs",
    body: "Larger projects broken into stages so most of the building stays comfortable and open.",
  },
  {
    icon: Siren,
    title: "24/7 emergency service",
    body: "When equipment fails, call any time. A down system in winter can't wait until Monday.",
  },
];

function Downtime() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,oklch(1_0_0/4%)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/4%)_1px,transparent_1px)] bg-size-[48px_48px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-xs tracking-widest text-brand-light uppercase">
            Minimal disruption
          </p>
          <h2 className="mt-4 text-4xl leading-tight font-extrabold sm:text-5xl">
            Your doors stay open while we work.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden border border-ink-border bg-ink-border md:grid-cols-3">
          {downtime.map(({ icon: Icon, title, body, tbd }, i) => (
            <Reveal key={title} delay={0.08 * i} className="bg-ink p-8">
              <Icon className="size-7 text-brand-light" />
              <h3 className="mt-5 text-xl font-bold">
                {tbd ? (
                  <Tbd note="Confirm MRI offers after-hours installs (content question 5)">{title}</Tbd>
                ) : (
                  title
                )}
              </h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <a
            href={company.emergencyPhoneHref}
            className="mt-10 inline-flex items-center gap-3 font-heading text-2xl font-extrabold hover:text-brand-light sm:text-3xl"
          >
            <Phone className="size-6 text-brand-light" /> {company.emergencyPhone}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Maintenance: service agreements as a checklist "work order".         */
/* ------------------------------------------------------------------ */

// TODO(MRI): replace with what commercial agreements actually include (content question 14).
const checklist = [
  "Filter changes on a set schedule",
  "Belts, bearings and motors inspected",
  "Coils cleaned for full efficiency",
  "Burners, heat exchangers and safeties checked",
  "Refrigerant and electrical checks",
  "Thermostats and controls verified",
];

function Maintenance() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <Reveal className="lg:order-last">
          <SectionHeading
            eyebrow="Service agreements"
            title="Keep it running at peak efficiency."
            description="A routine maintenance agreement keeps your equipment efficient, extends its life and cuts down on emergency calls, with records of every visit."
          />
          <Link
            href="/commercial/service-agreements"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "mt-8 h-12 px-6 text-base font-semibold",
            )}
          >
            Service agreements <ArrowRight />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border bg-card font-mono text-sm shadow-sm">
            <div className="flex items-center justify-between border-b bg-muted/60 px-6 py-3">
              <span className="text-xs tracking-widest text-muted-foreground uppercase">
                Preventive maintenance
              </span>
              <Wrench className="size-4 text-brand" />
            </div>
            <ul className="divide-y">
              {checklist.map((item) => (
                <li key={item} className="flex items-center gap-4 px-6 py-4">
                  <span className="flex size-5 shrink-0 items-center justify-center border-2 border-brand bg-brand text-brand-foreground">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span className="font-sans">{item}</span>
                </li>
              ))}
            </ul>
            <p className="border-t px-6 py-3 text-xs text-muted-foreground">
              Typical tasks. Plan details{" "}
              <Tbd note="What commercial agreements include (content question 14)">TBD</Tbd>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing: bid CTA plus inline links to the other commercial pages.     */
/* ------------------------------------------------------------------ */

function Closing() {
  return (
    <section className="border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Have a project out to bid?</h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Send us the plans and specs and we&apos;ll get you a detailed number.
            </p>
          </div>
          <Link
            href={bidHref}
            className={cn(buttonVariants({ size: "lg" }), "h-13 w-fit px-7 text-base font-semibold")}
          >
            <FileUp /> Request a Bid
          </Link>
        </Reveal>
        <nav aria-label="More commercial services" className="mt-10 border-t pt-6">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
            {[
              { title: "Commercial Plumbing", href: "/commercial/plumbing" },
              { title: "Design-Build", href: "/commercial/design-build" },
              { title: "Service Agreements", href: "/commercial/service-agreements" },
              { title: "Projects", href: "/commercial/projects" },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="group inline-flex items-center gap-1.5 hover:text-brand">
                  {link.title}
                  <ArrowRight className="size-3.5 text-brand transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
