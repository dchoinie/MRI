import type { Metadata } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";

import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { JsonLd } from "@/components/site/json-ld";
import { businessJsonLd, pages, siteUrl, titleSuffix } from "@/lib/seo";
import { company } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Headings: a sturdy grotesque that suits the logo's heavy lettering. */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pages["/"].title,
    template: `%s | ${titleSuffix}`,
  },
  description: pages["/"].description,
  applicationName: company.name,
  authors: [{ name: company.name, url: siteUrl }],
  creator: company.name,
  publisher: company.name,
  category: "Home services",
  // Phone numbers are already tap-to-call links; stop iOS restyling other digits.
  formatDetection: { telephone: false, address: false, email: false },
  robots:
    process.env.NEXT_PUBLIC_NO_INDEX === "true"
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
        },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: company.name,
  },
  twitter: { card: "summary_large_image" },
  // TODO: add Google Search Console / Bing verification codes once the site is live.
  // verification: { google: "", other: { "msvalidate.01": "" } },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col pb-16 lg:pb-0">
        <JsonLd data={businessJsonLd()} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
