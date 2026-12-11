import type { Metadata } from "next";
import { Clock, FileUp, Mail, Phone } from "lucide-react";

import { BidForm } from "@/components/commercial/bid-form";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { Tbd } from "@/components/site/section-heading";
import { company } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Request a Bid",
  description:
    "General contractors and owners: send plans and specs to Mechanical Resources, Inc. for a commercial plumbing or HVAC bid in Southern Minnesota.",
};

export default function RequestBidPage() {
  return (
    <>
      <PageHeader
        variant="commercial"
        crumbs={[
          { title: "Home", href: "/" },
          { title: "Commercial", href: "/commercial" },
        ]}
        current="Request a Bid"
        eyebrow="Request a bid"
        icon={FileUp}
        title="Send us your plans. We'll send you a number."
        description="General contractors, owners and property managers: share the project details and drawings, and our estimators will review the job and get back to you with a detailed bid."
        stats={[
          { value: "Plumbing", label: "Trade" },
          { value: "HVAC", label: "Trade" },
          { value: "Design-build", label: "Specialty" },
          { value: company.clientsServed, label: "Commercial clients" },
        ]}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:gap-16 lg:px-8 lg:py-24">
        <Reveal>
          <div className="border bg-card p-6 shadow-sm sm:p-10">
            <BidForm />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-6 lg:sticky lg:top-28">
            <div className="border border-ink bg-ink p-6 font-mono text-sm text-ink-foreground">
              <p className="text-xs tracking-widest text-ink-muted uppercase">Estimating</p>
              <p className="mt-3 font-sans text-xl font-bold">
                <Tbd note="Estimating contact (content plan: Joe Kratzke or Pat Lease)">Estimator TBD</Tbd>
              </p>
              <ul className="mt-5 space-y-3 font-sans">
                <li className="flex items-center gap-3">
                  <Phone className="size-4 text-brand-light" />
                  <a href={company.phoneHref} className="hover:text-brand-light">
                    {company.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="size-4 text-brand-light" />
                  {company.email ? (
                    <a href={`mailto:${company.email}`} className="hover:text-brand-light">
                      {company.email}
                    </a>
                  ) : (
                    <Tbd note="Bid email address (content question 8)">Bid email TBD</Tbd>
                  )}
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="size-4 text-brand-light" />
                  {company.hours}
                </li>
              </ul>
            </div>

            <div className="border p-6">
              <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                Helpful to include
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  "Mechanical and plumbing drawings",
                  "Project specifications",
                  "Addenda issued so far",
                  "Bid due date and delivery method",
                  "Site walk or pre-bid meeting dates",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
