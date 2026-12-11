import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, FileUp, Phone } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/site/image-placeholder";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading, Tbd } from "@/components/site/section-heading";
import { DirectoryView, ProjectDirectory } from "@/components/projects/project-directory";
import { company } from "@/lib/site-config";
import { featuredClients, projectSectors, totalClients } from "@/lib/projects";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Commercial Projects",
  description:
    "Commercial plumbing and HVAC projects by MRI across Southern Minnesota: schools, clinics, retail, offices, hotels and apartments, restaurants and churches.",
};

const bidHref = "/commercial/request-a-bid";

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <CaseStudies />
      <Directory />
      <Closing />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Header: commercial variant; the aside is a bar chart of sectors.     */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <PageHeader
      variant="commercial"
      crumbs={[
        { title: "Home", href: "/" },
        { title: "Commercial", href: "/commercial" },
      ]}
      current="Projects"
      eyebrow="Projects"
      icon={Building2}
      title="The buildings behind our reputation."
      description="From clinics and classrooms to malls, restaurants and churches, here are the businesses and institutions that have trusted MRI with their plumbing and HVAC."
      actions={[
        { label: "Request a Bid", href: bidHref, icon: FileUp },
        { label: "Browse Clients", href: "#directory", icon: ArrowRight, variant: "outline" },
      ]}
      stats={[
        { value: totalClients, label: "Clients listed" },
        { value: projectSectors.length, label: "Sectors" },
        { value: "Mankato", label: "& Southern MN" },
        { value: "Design-build", label: "Specialty" },
      ]}
      aside={<SectorChart />}
    />
  );
}

function SectorChart() {
  const max = Math.max(...projectSectors.map((s) => s.clients.length));
  const sorted = [...projectSectors].sort((a, b) => b.clients.length - a.clients.length);

  return (
    <div className="border border-ink-border bg-ink/80 p-5 font-mono backdrop-blur sm:p-6">
      <div className="flex items-center justify-between text-xs tracking-widest uppercase">
        <span className="text-ink-muted">Clients by sector</span>
        <span className="text-brand-light">n = {totalClients}</span>
      </div>
      <ul className="mt-5 space-y-3">
        {sorted.map((s, i) => (
          <li key={s.slug}>
            <Link
              href={`/commercial/projects?sector=${s.slug}#directory`}
              className="group grid grid-cols-[7.5rem_1fr_2rem] items-center gap-3 text-xs"
            >
              <span className="truncate text-ink-muted group-hover:text-ink-foreground">{s.name}</span>
              <span className="h-3 bg-white/5">
                <span
                  className={cn("block h-full", i === 0 ? "bg-brand" : "bg-white/40 group-hover:bg-brand-light")}
                  style={{ width: `${(s.clients.length / max) * 100}%` }}
                />
              </span>
              <span className="text-right text-ink-foreground">{s.clients.length}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Case studies: placeholder cards until MRI sends photos and details.  */
/* ------------------------------------------------------------------ */

// TODO(MRI): pick 4–6 projects and send photos, location, scope and year (feature question 4).
const caseStudySlots = featuredClients.slice(0, 3);

function CaseStudies() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Featured work"
          title="Project spotlights."
          description={
            <>
              Photos and project details for selected jobs.{" "}
              <Tbd note="Which projects to feature, plus photos and details (feature question 4)">
                Coming soon
              </Tbd>
            </>
          }
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {caseStudySlots.map((name, i) => (
          <Reveal key={name} delay={0.08 * i}>
            <article className={cn("flex h-full flex-col border", i === 0 && "lg:col-span-1")}>
              <ImagePlaceholder
                label={`Photo: ${name} project`}
                className="aspect-4/3 w-full rounded-none border-0 border-b-2"
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  {projectSectors.find((s) => s.clients.some((c) => c.name === name))?.name}
                </p>
                <h3 className="mt-2 text-xl font-bold">{name}</h3>
                <dl className="mt-4 grid grid-cols-3 gap-3 border-t pt-4 font-mono text-xs">
                  {["Scope", "Year", "Type"].map((label) => (
                    <div key={label}>
                      <dt className="tracking-widest text-muted-foreground uppercase">{label}</dt>
                      <dd className="mt-1 font-sans text-sm">
                        <Tbd note="Project details from MRI">TBD</Tbd>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Directory: every client, filterable by sector via ?sector=.          */
/* ------------------------------------------------------------------ */

function Directory() {
  return (
    <section id="directory" className="scroll-mt-24 border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Client directory"
            title="Every client, by sector."
            description="Filter by sector to see who we've worked with. Highlighted names are some of our most recognizable projects."
          />
        </Reveal>
        <div className="mt-10">
          <Suspense fallback={<DirectoryView active={null} />}>
            <ProjectDirectory />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing: "your building could be next" with bid and phone.           */
/* ------------------------------------------------------------------ */

function Closing() {
  return (
    <section className="bg-ink text-ink-foreground">
      <Reveal className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8 lg:py-20">
        <div>
          <p className="font-mono text-xs tracking-widest text-brand-light uppercase">Next project</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Your building could be next.</h2>
          <p className="mt-3 max-w-xl text-ink-muted">
            Send us your plans for a bid, or call to talk through a design-build project.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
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
    </section>
  );
}
