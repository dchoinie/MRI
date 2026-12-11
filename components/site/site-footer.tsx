import Link from "next/link"
import { cacheLife } from "next/cache"
import { Award, Clock, Mail, MapPin, Phone, ShieldCheck, Siren } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Logo } from "@/components/site/logo"
import {
  commercialNav,
  company,
  emergencyHref,
  estimateHref,
  footerCompanyLinks,
  residentialNav,
  type NavLink,
} from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      {/* Call-to-action band */}
      <section className="bg-brand text-brand-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Ready to get started?</h2>
            <p className="mt-1 text-brand-foreground/85">
              Free estimates on new systems, replacements and remodels.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={estimateHref}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 bg-ink px-6 text-base font-semibold text-ink-foreground hover:bg-ink/85"
              )}
            >
              Request an Estimate
            </Link>
            <a
              href={company.phoneHref}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-brand-foreground/60 bg-transparent px-6 text-base font-semibold text-brand-foreground hover:bg-brand-foreground/10 hover:text-brand-foreground"
              )}
            >
              <Phone /> {company.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Main footer */}
      <div className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr] lg:px-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label={`${company.name} home`}>
              <Logo tone="dark" className="h-16" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              {company.tagline}
              {company.foundedYear ? ` Serving the Mankato area since ${company.foundedYear}.` : null}
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-brand-light" /> {company.credentials[0]}
              </li>
              <li className="flex items-center gap-2">
                <Award className="size-4 text-brand-light" /> {company.credentials[1]}
              </li>
            </ul>
            {/* TODO(MRI): Lennox dealer badge / BBB seal once confirmed (content question 12, asset C9). */}
            <div className="mt-5 flex gap-3" aria-hidden>
              <BadgePlaceholder label="Lennox badge" />
              <BadgePlaceholder label="BBB seal" />
            </div>
            <a
              href={company.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-ink-border px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:border-white/30 hover:text-ink-foreground"
            >
              <FacebookIcon className="size-4" />
              Follow us on Facebook
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <FooterColumn title="Residential" links={[{ title: "All home services", href: residentialNav.href }, ...residentialNav.items]} />
          <FooterColumn
            title="Commercial"
            links={[
              { title: "All commercial services", href: commercialNav.href },
              ...commercialNav.items,
              ...(commercialNav.cta ? [commercialNav.cta] : []),
            ]}
          />
          <FooterColumn title="Company" links={footerCompanyLinks} />

          {/* Contact */}
          <div>
            <FooterHeading>Contact</FooterHeading>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={company.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 text-ink-muted hover:text-ink-foreground"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-light" />
                  <span>
                    {company.address.street}
                    <br />
                    {company.address.city}, {company.address.state} {company.address.zip}
                  </span>
                </a>
              </li>
              <li>
                <a href={company.phoneHref} className="flex items-center gap-2.5 font-semibold hover:text-brand-light">
                  <Phone className="size-4 shrink-0 text-brand-light" /> {company.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-ink-muted">
                <Mail className="size-4 shrink-0 text-brand-light" />
                {company.email ? (
                  <a href={`mailto:${company.email}`} className="hover:text-ink-foreground">
                    {company.email}
                  </a>
                ) : (
                  <span className="italic opacity-70">Email TBD</span>
                )}
              </li>
              <li className="flex items-center gap-2.5 text-ink-muted">
                <Clock className="size-4 shrink-0 text-brand-light" /> {company.hours}
              </li>
            </ul>
            <Link
              href={emergencyHref}
              className="mt-5 flex items-start gap-2.5 rounded-md border border-ink-border bg-white/5 p-3 text-sm hover:bg-white/10"
            >
              <Siren className="mt-0.5 size-4 shrink-0 text-brand-light" />
              <span>
                <span className="block font-semibold">24/7 Emergency Service</span>
                <span className="text-ink-muted">No heat, burst pipe or leak? Call {company.emergencyPhone}.</span>
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-ink-border">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>
              © <CopyrightYear /> {company.name} All rights reserved.
              {/* TODO(MRI): licence number(s) (content question 11). */}
            </p>
            <div className="flex gap-5">
              <Link href="/privacy" className="hover:text-ink-foreground">
                Privacy Policy
              </Link>
              <Link href="/service-area" className="hover:text-ink-foreground">
                Service Area
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 font-heading text-sm font-bold tracking-wider text-ink-foreground uppercase">
      {children}
    </h2>
  )
}

function FooterColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title}>
      <FooterHeading>{title}</FooterHeading>
      <ul className="space-y-2.5 text-sm">
        {links.map((link) => (
          <li key={link.href + link.title}>
            <Link href={link.href} className="text-ink-muted transition-colors hover:text-ink-foreground">
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function BadgePlaceholder({ label }: { label: string }) {
  return (
    <span className="flex h-12 w-24 items-center justify-center rounded border border-dashed border-ink-border text-center text-[0.65rem] leading-tight text-ink-muted uppercase">
      {label}
    </span>
  )
}

/** The current year, cached (Cache Components can't read the clock during prerender). */
async function CopyrightYear() {
  "use cache"
  cacheLife("days")
  return new Date().getFullYear()
}

/** Facebook's "f" mark. Lucide no longer ships brand logos. */
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07" />
    </svg>
  )
}
