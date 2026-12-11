import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, House, Mail, Phone, Siren } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { company, emergencyHref } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page Not Found",
};

const destinations = [
  { icon: House, title: "Residential", body: "Heating, cooling, plumbing and water heaters for your home.", href: "/residential" },
  { icon: Building2, title: "Commercial", body: "Plumbing, HVAC and design-build for contractors and businesses.", href: "/commercial" },
  { icon: Mail, title: "Contact", body: "Request an estimate, find our office or give us a call.", href: "/contact" },
];

/**
 * 404 page. Renders inside the root layout, so the header and footer stay.
 * Many visitors land here from old mrimankato.com links, so it says so and
 * points to the main sections; known old pages redirect in next.config.ts.
 */
export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <div
        aria-hidden
        className="absolute -top-40 -right-40 size-[32rem] rounded-full bg-brand/25 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
          <div>
            <p className="font-mono text-sm font-semibold tracking-widest text-brand-light uppercase">
              Error 404
            </p>
            <h1 className="mt-4 text-4xl leading-tight font-extrabold sm:text-5xl lg:text-6xl">
              This page doesn&apos;t lead anywhere.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
              The link may be out of date: we recently rebuilt our website, and some old pages
              moved. Try one of these, or give us a call and we&apos;ll help directly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/"
                className={cn(buttonVariants({ size: "lg" }), "h-13 px-7 text-base font-semibold")}
              >
                <House /> Back to Home
              </Link>
              <a
                href={company.phoneHref}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-13 border-ink-border bg-transparent px-7 text-base font-semibold text-ink-foreground hover:bg-white/10 hover:text-ink-foreground",
                )}
              >
                <Phone /> {company.phone}
              </a>
            </div>
          </div>

          <div className="space-y-3">
            {destinations.map(({ icon: Icon, title, body, href }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center gap-5 rounded-2xl border border-ink-border bg-white/5 p-5 transition-colors hover:border-brand/60 hover:bg-white/10"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-light">
                  <Icon className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block text-lg font-bold">{title}</span>
                  <span className="block text-sm text-ink-muted">{body}</span>
                </span>
                <ArrowRight className="size-5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink-foreground" />
              </Link>
            ))}
            <Link
              href={emergencyHref}
              className="flex items-center gap-5 rounded-2xl bg-brand p-5 text-brand-foreground transition-colors hover:bg-brand-hover"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <Siren className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block text-lg font-bold">Have an emergency?</span>
                <span className="block text-sm text-white/85">No heat, a burst pipe or a leak: here&apos;s what to do.</span>
              </span>
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
