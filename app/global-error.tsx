"use client";

import Image from "next/image";

import { company } from "@/lib/site-config";
import logo from "@/public/brand/mri-logo.png";
import "./globals.css";

/**
 * Last-resort error page, used only when the root layout itself fails. It
 * replaces the whole document, so it has its own <html>, <body> and styles,
 * and no header or footer. Kept deliberately simple so it can't fail too.
 * Page-level errors use app/error.tsx instead.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body className="flex min-h-svh items-center justify-center bg-background px-4 py-16 font-sans text-foreground antialiased">
        <title>{`Something went wrong | ${company.name}`}</title>
        <main className="w-full max-w-lg text-center">
          <Image src={logo} alt={company.name} className="mx-auto h-auto w-44" priority />
          <h1 className="mt-10 text-3xl font-extrabold sm:text-4xl">Something went wrong.</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Our website hit a problem loading this page. Please try again, or call us. We&apos;re
            happy to help over the phone.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => retry()}
              className="h-12 w-full rounded-lg bg-brand px-6 font-semibold text-brand-foreground hover:bg-brand-hover sm:w-auto"
            >
              Try again
            </button>
            <a
              href={company.phoneHref}
              className="flex h-12 w-full items-center justify-center rounded-lg border px-6 font-semibold hover:bg-muted sm:w-auto"
            >
              Call {company.phone}
            </a>
          </div>
          <p className="mt-10 text-sm text-muted-foreground">
            {company.address.street}, {company.address.city}, {company.address.state} {company.address.zip}
          </p>
        </main>
      </body>
    </html>
  );
}
