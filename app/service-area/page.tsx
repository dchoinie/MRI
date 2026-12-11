import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Navigation, Phone } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading, Tbd } from "@/components/site/section-heading";
import { company, estimateHref } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Service Area",
  description:
    "MRI serves homes and businesses in Mankato and the surrounding southern Minnesota area with plumbing, heating and cooling.",
};

/*
 * TODO(MRI): the full list of towns and counties served (content question 6),
 * and whether to build per-town pages (content question 8). The towns below
 * are the ones MRI's own client list shows work in; everything else is TBD.
 */
const knownTowns = [
  { name: "Mankato", note: "Home base, 20 Map Drive" },
  { name: "St. Peter", note: "Commercial projects" },
  { name: "Lake Crystal", note: "Commercial projects" },
  { name: "Eagle Lake", note: "Commercial projects" },
];

export default function ServiceAreaPage() {
  return (
    <>
      <PageHeader
        current="Service Area"
        eyebrow="Service area"
        icon={MapPin}
        title="Based in Mankato. Serving the area around it."
        description="Our trucks leave from Map Drive in Mankato every morning. If you're in town or nearby, we can probably get to you. Call and ask."
        actions={[
          { label: `Call ${company.phone}`, href: company.phoneHref, icon: Phone },
          { label: "Request an Estimate", href: estimateHref, variant: "outline" },
        ]}
        aside={<RadiusGraphic />}
      />
      <Towns />
      <MapSection />
    </>
  );
}

/* Header aside: concentric rings around the shop, not a real map. */
function RadiusGraphic() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm">
      <svg viewBox="0 0 200 200" className="size-full" aria-hidden="true">
        {[90, 66, 42].map((r, i) => (
          <circle
            key={r}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke="currentColor"
            strokeDasharray={i === 0 ? "3 5" : undefined}
            className={i === 0 ? "text-ink-border" : "text-white/15"}
          />
        ))}
        <circle cx="100" cy="100" r="20" className="fill-brand/20" />
        <circle cx="100" cy="100" r="6" className="fill-brand" />
        {[
          [62, 58],
          [146, 72],
          [70, 146],
          [138, 138],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" className="fill-ink-foreground/70" />
        ))}
      </svg>
      <div className="absolute inset-x-0 top-[57%] text-center">
        <p className="font-heading text-lg font-bold">Mankato</p>
        <p className="text-xs text-ink-muted">20 Map Drive</p>
      </div>
      <p className="absolute inset-x-0 bottom-0 text-center text-xs text-ink-muted">
        Illustration only. <Tbd note="Service radius or counties (content question 6)">Area TBD</Tbd>
      </p>
    </div>
  );
}

function Towns() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Where we work"
            title="Towns we serve"
            description="We work in homes and buildings across the Mankato area. Don't see your town? That doesn't mean we can't come. Give us a call."
          />
          <a
            href={company.phoneHref}
            className={cn(buttonVariants({ size: "lg" }), "mt-8 h-12 px-6 text-base font-semibold")}
          >
            <Phone /> Ask if we cover you
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="divide-y rounded-2xl border bg-card">
            {knownTowns.map((town) => (
              <li key={town.name} className="flex items-center gap-4 px-6 py-5">
                <MapPin className="size-5 shrink-0 text-brand" />
                <span className="flex-1 text-lg font-semibold">{town.name}</span>
                <span className="text-sm text-muted-foreground">{town.note}</span>
              </li>
            ))}
            <li className="px-6 py-5 text-sm text-muted-foreground">
              <Tbd note="Full list of towns and counties (content question 6)">More towns TBD</Tbd>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section className="border-t bg-muted/50">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[3fr_2fr] lg:items-center lg:px-8">
        <Reveal>
          <iframe
            title="Map to MRI's office"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              `${company.address.street}, ${company.address.city}, ${company.address.state} ${company.address.zip}`,
            )}&output=embed`}
            className="aspect-video w-full rounded-2xl border bg-card"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-3xl font-bold">Stop by the shop</h2>
          <address className="mt-4 text-lg not-italic">
            {company.address.street}
            <br />
            {company.address.city}, {company.address.state} {company.address.zip}
          </address>
          <p className="mt-2 text-muted-foreground">{company.hours}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={company.mapHref}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 bg-background px-6 text-base font-semibold")}
            >
              <Navigation /> Directions
            </a>
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "h-12 px-6 text-base font-semibold")}
            >
              Contact us <ArrowRight />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
