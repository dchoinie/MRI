import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, BriefcaseBusiness, HardHat, Phone, ShieldCheck, Users } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { company } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Careers at Mechanical Resources, Inc. in Mankato, MN. We don't have open positions right now, but we're always glad to hear from skilled plumbers and HVAC technicians.",
};

/*
 * No openings for now. When MRI is hiring, replace the "no open positions" panel
 * with a list of roles (title, type, short description, how to apply).
 * TODO(MRI): confirm MRI wants this page at all (feature question 5).
 */
export default function CareersPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { title: "Home", href: "/" },
          { title: "About", href: "/about" },
        ]}
        current="Careers"
        eyebrow="Careers"
        icon={HardHat}
        title="Build your career with a local team."
        description="Mechanical Resources, Inc. is a Mankato plumbing, heating and cooling contractor with an award-winning safety program and a commitment to continuing education."
        points={[
          { icon: ShieldCheck, label: "Award-winning safety program" },
          { icon: BookOpen, label: "Annual continuing education" },
        ]}
      />

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <div className="rounded-3xl border-2 border-dashed p-10 text-center sm:p-14">
            <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <BriefcaseBusiness className="size-7" />
            </span>
            <h2 className="mt-6 text-3xl font-bold">No open positions right now.</h2>
            <p className="mx-auto mt-3 max-w-lg text-lg leading-relaxed text-muted-foreground">
              We don&apos;t have any openings at the moment, but we&apos;re always glad to hear
              from skilled plumbers and HVAC technicians. Give us a call to introduce yourself.
            </p>
            <a
              href={company.phoneHref}
              className={cn(buttonVariants({ size: "lg" }), "mt-8 h-12 px-6 text-base font-semibold")}
            >
              <Phone /> Call {company.phone}
            </a>
            <p className="mt-4 text-sm text-muted-foreground">Office hours {company.hours}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Link
            href="/about/team"
            className="group mt-8 flex items-center gap-4 rounded-2xl border p-5 transition-colors hover:border-brand/40"
          >
            <Users className="size-5 text-brand" />
            <span className="flex-1">
              <span className="block font-semibold group-hover:text-brand">Meet the team</span>
              <span className="text-sm text-muted-foreground">The people you&apos;d be working with</span>
            </span>
            <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
