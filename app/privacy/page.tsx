import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";

import { PageHeader } from "@/components/site/page-header";
import { Tbd } from "@/components/site/section-heading";
import { company } from "@/lib/site-config";
import { PageTransition } from "@/components/site/page-transition";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/privacy");

/*
 * TODO(MRI): this is a plain-language draft, not legal advice. MRI (and its
 * lawyer, if it has one) should review it before launch. It assumes hosting on
 * Vercel, form delivery through Resend, Google reCAPTCHA on forms and Google
 * Analytics; update it if any of those change.
 */
const sections = [
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>
          When you fill out a form on this site, such as an estimate request or a bid request, we
          receive what you type in: usually your name, phone number, email address, address and a
          description of the work.
        </p>
        <p>
          Like most websites, this site&apos;s host, Vercel, records basic technical information
          when you visit, such as your browser type, the page you asked for and your IP address. This
          keeps the site running and secure.
        </p>
      </>
    ),
  },
  {
    id: "analytics",
    title: "Website analytics",
    body: (
      <>
        <p>
          We use Google Analytics to understand how people use this site, so we can improve it. It
          tells us things like which pages are visited, how visitors found us, what kind of device
          they use, their general area (such as the city), and which buttons they tap, for example
          our phone number or the directions link. It doesn&apos;t tell us your name or contact
          details.
        </p>
        <p>
          Google processes this information under its own{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-foreground underline"
          >
            privacy policy
          </a>
          . You can stop Google Analytics from collecting data about you with Google&apos;s{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-foreground underline"
          >
            opt-out browser add-on
          </a>
          , or by blocking cookies in your browser.
        </p>
      </>
    ),
  },
  {
    id: "spam-protection",
    title: "Spam protection",
    body: (
      <p>
        Our forms use Google reCAPTCHA to tell real people from automated spam. To do that,
        reCAPTCHA collects information about your device and how you use the page, such as your IP
        address and mouse and keyboard activity, and sends it to Google. Its use is subject to
        Google&apos;s{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-foreground underline"
        >
          Privacy Policy
        </a>{" "}
        and{" "}
        <a
          href="https://policies.google.com/terms"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-foreground underline"
        >
          Terms of Service
        </a>
        .
      </p>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: (
      <p>
        We use your information to answer your request: to call or email you back, schedule a
        visit, or prepare an estimate or bid. We don&apos;t sell your information, and we
        don&apos;t use it for anything unrelated to the work you asked about.
      </p>
    ),
  },
  {
    id: "who-we-share-it-with",
    title: "Who we share it with",
    body: (
      <>
        <p>
          We share your information only with the people and services we need to do the job or run
          this website:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <span className="font-medium text-foreground">Vercel</span>, which hosts this website.
          </li>
          <li>
            <span className="font-medium text-foreground">Resend</span>, which delivers the forms
            you send us to our office by email.
          </li>
          <li>
            <span className="font-medium text-foreground">Google</span>, for reCAPTCHA spam
            protection, Google Analytics and embedded maps.
          </li>
          <li>A financing partner, only if you ask to apply for financing.</li>
        </ul>
        <p>These services handle your information under their own privacy policies.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        Google Analytics uses cookies to tell new visits from returning ones, and reCAPTCHA may set
        a cookie to help tell people from bots. This site doesn&apos;t use advertising cookies.{" "}
        <Tbd note="Stays true only if Google signals and ads features are left off in GA">
          Confirm at GA setup
        </Tbd>{" "}
        Pages with an embedded Google Map may let Google set its own cookies when the map loads.
      </p>
    ),
  },
  {
    id: "your-choices",
    title: "Your choices",
    body: (
      <p>
        You can ask us what information we have about you, or ask us to correct or delete it, by
        calling {company.phone}.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        If we change how we handle information, we&apos;ll update this page and the date at the
        top.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <PageTransition>
      <PageHeader
        current="Privacy Policy"
        eyebrow="Legal"
        icon={ShieldCheck}
        title="Privacy policy"
        description="The short version: we use what you send us to answer your request, and nothing else."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              On this page
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-muted-foreground hover:text-foreground">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="max-w-3xl">
            <p className="text-sm text-muted-foreground">
              Last updated <Tbd note="Effective date, set at launch">date TBD</Tbd> ·{" "}
              <Tbd note="Draft: needs MRI (and legal) review before launch">Draft for review</Tbd>
            </p>
            <p className="mt-6 text-lg">
              This policy explains how {company.name} (&ldquo;MRI&rdquo;, &ldquo;we&rdquo;) handles
              information you share through this website.
            </p>
            {sections.map((s) => (
              <div key={s.id} id={s.id} className="scroll-mt-28 border-t pt-8 mt-10">
                <h2 className="text-2xl font-bold">{s.title}</h2>
                <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">{s.body}</div>
              </div>
            ))}
            <div className="mt-12 rounded-2xl border bg-muted/50 p-6">
              <h2 className="font-bold">Questions?</h2>
              <p className="mt-1 text-muted-foreground">
                Call us at{" "}
                <a href={company.phoneHref} className="font-semibold text-foreground underline">
                  {company.phone}
                </a>{" "}
                or write to {company.name}, {company.address.street}, {company.address.city},{" "}
                {company.address.state} {company.address.zip}.
              </p>
            </div>
          </article>
        </div>
      </section>
    </PageTransition>
  );
}
