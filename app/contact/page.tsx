import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  FileUp,
  HardHat,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
  Siren,
} from "lucide-react";

import officeImage from "@/public/mri-office.jpg";
import { EstimateForm } from "@/components/contact/estimate-form";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { Tbd } from "@/components/site/section-heading";
import { company, emergencyHref } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact Mechanical Resources, Inc. in Mankato, MN. Call ${company.phone}, request an estimate online, or visit us at ${company.address.street}. 24-hour emergency service available.`,
};

const address = `${company.address.street}, ${company.address.city}, ${company.address.state} ${company.address.zip}`;

export default function ContactPage() {
  return (
    <>
      <Header />
      <Main />
      <OtherWays />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Header: no buttons; the aside is a "call us" card, the fastest route. */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <PageHeader
      current="Contact"
      eyebrow="Contact"
      icon={MessageSquare}
      title="Let's talk about your project."
      description="Call us, stop by the shop, or send a request below and we'll get back to you during business hours."
      aside={
        <div className="divide-y divide-ink-border overflow-hidden rounded-2xl border border-ink-border bg-white/5 backdrop-blur">
          <a
            href={company.phoneHref}
            className="group flex items-center gap-4 p-6 transition-colors hover:bg-white/5"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand">
              <Phone className="size-5" />
            </span>
            <span className="flex-1">
              <span className="block text-sm text-ink-muted">Call the office</span>
              <span className="font-heading text-2xl font-extrabold sm:text-3xl">{company.phone}</span>
            </span>
            <ArrowRight className="size-5 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink-foreground" />
          </a>
          <a
            href={company.emergencyPhoneHref}
            className="group flex items-center gap-4 p-6 transition-colors hover:bg-white/5"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
              <Siren className="size-5 text-brand-light" />
            </span>
            <span className="flex-1">
              <span className="block text-sm text-ink-muted">24-hour emergency service</span>
              <span className="font-heading text-xl font-bold">{company.emergencyPhone}</span>
            </span>
            <ArrowRight className="size-5 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink-foreground" />
          </a>
          <div className="flex items-center gap-4 p-6">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
              <Clock className="size-5 text-brand-light" />
            </span>
            <span>
              <span className="block text-sm text-ink-muted">Office hours</span>
              <span className="font-semibold">{company.hours}</span>
            </span>
          </div>
        </div>
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* Main: the form beside a visit-us column with photo, details and map.  */
/* ------------------------------------------------------------------ */

function Main() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:px-8 lg:py-24">
      <Reveal>
        <div className="rounded-3xl border bg-card p-6 shadow-sm sm:p-10">
          <h2 className="text-3xl font-bold">Request an estimate</h2>
          <p className="mt-2 text-muted-foreground">
            Tell us a bit about what you need. Estimates on new heating and cooling systems are
            free.
          </p>
          <div className="mt-8">
            <EstimateForm />
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="space-y-6">
        <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
          <Image
            src={officeImage}
            alt={`The MRI building at ${address}`}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 420px, 100vw"
            className="object-cover object-[60%_center]"
          />
        </div>

        <dl className="space-y-5">
          <div className="flex gap-4">
            <MapPin className="mt-1 size-5 shrink-0 text-brand" />
            <div>
              <dt className="text-sm font-semibold text-muted-foreground">Visit us</dt>
              <dd className="mt-0.5 font-semibold">
                {company.address.street}
                <br />
                {company.address.city}, {company.address.state} {company.address.zip}
              </dd>
              <dd>
                <a
                  href={company.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
                >
                  Get directions <Navigation className="size-3.5" />
                </a>
              </dd>
            </div>
          </div>
          <div className="flex gap-4">
            <Mail className="mt-1 size-5 shrink-0 text-brand" />
            <div>
              <dt className="text-sm font-semibold text-muted-foreground">Email</dt>
              <dd className="mt-0.5 font-semibold">
                {company.email ? (
                  <a href={`mailto:${company.email}`} className="hover:text-brand">
                    {company.email}
                  </a>
                ) : (
                  <Tbd note="Public email address (content question 8)">Email TBD</Tbd>
                )}
              </dd>
            </div>
          </div>
          <div className="flex gap-4">
            <Clock className="mt-1 size-5 shrink-0 text-brand" />
            <div>
              <dt className="text-sm font-semibold text-muted-foreground">Hours</dt>
              <dd className="mt-0.5 font-semibold">{company.hours}</dd>
              <dd className="text-sm text-muted-foreground">24-hour emergency service available</dd>
            </div>
          </div>
        </dl>

        <div className="overflow-hidden rounded-2xl border">
          <iframe
            title={`Map of ${address}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-4/3 w-full"
          />
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Other ways: bid requests, emergencies, careers.                       */
/* ------------------------------------------------------------------ */

const otherWays = [
  {
    icon: FileUp,
    title: "Contractors: request a bid",
    body: "Send plans and specs for a commercial bid.",
    href: "/commercial/request-a-bid",
  },
  {
    icon: Siren,
    title: "Emergency? Start here",
    body: "What to do before we arrive.",
    href: emergencyHref,
  },
  {
    icon: HardHat,
    title: "Join our team",
    body: "Plumbers and HVAC technicians.",
    href: "/careers",
  },
];

function OtherWays() {
  return (
    <section className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        {otherWays.map(({ icon: Icon, title, body, href }, i) => (
          <Reveal key={href} delay={0.05 * i} className="flex">
            <Link
              href={href}
              className="group flex flex-1 items-center gap-4 rounded-2xl border bg-background p-5 transition-colors hover:border-brand/40"
            >
              <Icon className="size-6 shrink-0 text-brand" />
              <span className="flex-1">
                <span className="block font-bold group-hover:text-brand">{title}</span>
                <span className="text-sm text-muted-foreground">{body}</span>
              </span>
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
