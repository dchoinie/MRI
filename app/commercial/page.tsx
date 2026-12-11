import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, FileUp, HardHat, Phone } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { commercialNav, company } from "@/lib/site-config";
import { featuredClients, projectSectors, sectorIcons, totalClients } from "@/lib/projects";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Commercial Plumbing & HVAC Contractor",
  description:
    "Mechanical contractor for Southern Minnesota's general contractors and businesses: commercial plumbing, HVAC, design-build and service agreements for new construction, remodels and additions.",
};

const bidHref = "/commercial/request-a-bid";

export default function CommercialPage() {
  return (
    <>
      <PageHeader
        variant="commercial"
        current="Commercial"
        eyebrow="Overview"
        icon={Building2}
        title="Mechanical contractor for Southern Minnesota's builders and businesses."
        description="Plumbing and HVAC for new construction, remodels and additions. We pride ourselves on our working relationships with area general contractors, built on quality work ethic, quality communication and a quality final product."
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
      />
      <Services />
      <Sectors />
      <Partner />
    </>
  );
}

/* Services: an index of the commercial pages, numbered like drawing sheets. */
function Services() {
  const items = commercialNav.items.filter((item) => item.href !== "/commercial/projects");

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading eyebrow="What we do" title="Everything mechanical, under one contract." />
      </Reveal>
      <ul className="mt-12 grid gap-px overflow-hidden border bg-border sm:grid-cols-2">
        {items.map(({ title, href, description, icon: Icon }, i) => (
          <Reveal as="li" key={href} delay={0.05 * i} className="bg-background">
            <Link href={href} className="group flex h-full items-start gap-5 p-8 transition-colors hover:bg-muted/40">
              {Icon && (
                <span className="flex size-12 shrink-0 items-center justify-center bg-ink text-ink-foreground">
                  <Icon className="size-5" />
                </span>
              )}
              <span className="flex-1">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 block text-2xl font-bold group-hover:text-brand">{title}</span>
                <span className="mt-1 block text-muted-foreground">{description}</span>
              </span>
              <ArrowRight className="mt-6 size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand" />
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* Sectors: icon tiles linking into the filtered project directory, plus a name strip. */
function Sectors() {
  return (
    <section className="border-y bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Sectors"
              title={`${totalClients} clients across ${projectSectors.length} sectors.`}
              description="Schools, clinics, retail, offices, hotels and apartments, restaurants and churches."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/commercial/projects"
              className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"
            >
              See every project <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {projectSectors.map((sector, i) => {
            const Icon = sectorIcons[sector.slug] ?? Building2;
            return (
              <Reveal as="li" key={sector.slug} delay={0.03 * i}>
                <Link
                  href={`/commercial/projects?sector=${sector.slug}#directory`}
                  className="flex h-full flex-col border bg-background p-4 transition-colors hover:border-brand"
                >
                  <Icon className="size-6 text-brand" />
                  <span className="mt-3 font-semibold">{sector.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">{sector.clients.length} clients</span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
        <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
          Including {featuredClients.join(" · ")}
        </p>
      </div>
    </section>
  );
}

/* Partner: GC-focused close with safety and the bid CTA. */
function Partner() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-20 lg:px-8 lg:py-24">
        <Reveal>
          <p className="font-mono text-xs tracking-widest text-brand-light uppercase">For general contractors</p>
          <h2 className="mt-4 text-4xl leading-tight font-extrabold sm:text-5xl">
            A mechanical sub you won&apos;t have to chase.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
            Clear communication, crews that keep your schedule, and an award-winning safety
            program on every jobsite.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={bidHref} className={cn(buttonVariants({ size: "lg" }), "h-12 px-6 text-base font-semibold")}>
              <FileUp /> Request a Bid
            </Link>
            <a
              href={company.phoneHref}
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "h-12 border border-ink-border px-6 text-base font-semibold text-ink-foreground hover:bg-white/10 hover:text-ink-foreground",
              )}
            >
              <Phone /> {company.phone}
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            href="/about#safety"
            className="group block border border-ink-border p-8 transition-colors hover:bg-white/5"
          >
            <HardHat className="size-8 text-brand-light" />
            <p className="mt-5 text-xl font-bold">Step &amp; Platinum Step awards</p>
            <p className="mt-1 text-ink-muted">Associated Builders &amp; Contractors</p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-light">
              Our safety program <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
