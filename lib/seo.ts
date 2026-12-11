import type { Metadata, MetadataRoute } from "next"

import { company } from "@/lib/site-config"

/**
 * SEO for the whole site, in one place.
 *
 * Every page's title, description and keywords live in `pages` below, keyed by
 * its path. A page exports `metadata = pageMetadata("/its/path")`, and that
 * one entry drives its <title>, meta description, canonical URL, Open Graph /
 * social card, share image, sitemap entry and (for service pages) Service
 * structured data. Adding a page means adding it here too, so nothing gets
 * missed from the sitemap.
 */

/** The public site. Override with NEXT_PUBLIC_SITE_URL, e.g. on a staging deploy. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mrimankato.com").replace(/\/$/, "")

/** Shown after each page title: "Furnace Repair in Mankato, MN | Mechanical Resources". */
export const titleSuffix = "Mechanical Resources"

/** Terms every page shares; each page adds its own in front. */
const baseKeywords = [
  "Mechanical Resources",
  "MRI Mankato",
  "Mankato MN",
  "Southern Minnesota",
  "plumbing heating cooling",
]

type Service = {
  /** schema.org serviceType, e.g. "Furnace repair". */
  type: string
  audience: "Residential" | "Commercial"
}

type PageSeo = {
  title: string
  /** Use the title exactly as written, without " | Mechanical Resources" (home page). */
  absoluteTitle?: boolean
  /** Aim for 120–160 characters; search results cut off longer ones. */
  description: string
  keywords?: string[]
  /** Adds Service structured data for this page. */
  service?: Service
  /** Sitemap hint, 0–1. Defaults to 0.5. */
  priority?: number
  noIndex?: boolean
}

const location = "Mankato, MN"

export const pages = {
  "/": {
    title: `Plumbing, Heating & Cooling in ${location} | ${titleSuffix}`,
    absoluteTitle: true,
    description: `${company.name} (MRI) provides residential and commercial plumbing, heating and air conditioning in ${location}. Lennox authorized dealer. 24/7 emergency service.`,
    keywords: ["Mankato plumber", "Mankato HVAC", "furnace repair Mankato", "air conditioning Mankato", "mechanical contractor Mankato"],
    priority: 1,
  },

  /* Residential */
  "/residential": {
    title: "Home Plumbing, Heating & Cooling in Mankato",
    description: `Residential heating, cooling, plumbing, water heaters, in-floor heat and indoor air quality in ${location}. Free estimates on new systems and 24/7 emergency service.`,
    keywords: ["residential HVAC Mankato", "home plumbing Mankato", "furnace and air conditioning"],
    priority: 0.9,
  },
  "/residential/heating": {
    title: `Furnace & Heat Pump Repair in ${location}`,
    description: `Furnace and heat pump repair, replacement and tune-ups in ${location}. Lennox authorized dealer with free estimates on new systems and rebate paperwork help.`,
    keywords: ["furnace repair Mankato", "furnace replacement", "heat pump installation", "Lennox furnace", "furnace tune-up"],
    service: { type: "Furnace and heat pump repair and installation", audience: "Residential" },
    priority: 0.9,
  },
  "/residential/cooling": {
    title: `AC Repair & Replacement in ${location}`,
    description: `Central air conditioner repair, replacement and tune-ups in ${location}. Lennox authorized dealer with free estimates on new systems and Energy Star rebate help.`,
    keywords: ["AC repair Mankato", "air conditioner replacement", "central air installation", "Lennox air conditioner", "AC tune-up"],
    service: { type: "Air conditioning repair and installation", audience: "Residential" },
    priority: 0.9,
  },
  "/residential/plumbing": {
    title: `Plumbing Repair & Fixtures in ${location}`,
    description: `Residential plumbing in ${location}: leak and pipe repairs, toilets, faucets and Kohler, Moen and Delta fixtures, plus plumbing for remodels. 24/7 emergency service.`,
    keywords: ["plumber Mankato", "plumbing repair", "leak repair", "faucet installation", "toilet repair", "Kohler", "Moen", "Delta"],
    service: { type: "Residential plumbing", audience: "Residential" },
    priority: 0.9,
  },
  "/residential/water-heaters": {
    title: `Water Heater Repair & Replacement in ${location}`,
    description: `Water heater repair and replacement in ${location}. A.O. Smith and State water heaters, Energy Star rebate help, and 24/7 emergency service for leaks.`,
    keywords: ["water heater repair Mankato", "water heater replacement", "water heater installation", "A.O. Smith", "State water heaters"],
    service: { type: "Water heater repair and installation", audience: "Residential" },
    priority: 0.8,
  },
  "/residential/radiant-heating": {
    title: `In-Floor Radiant Heating in ${location}`,
    description: `In-floor radiant heating by Uponor for basements, bathrooms, garages and new homes in ${location}. Quiet, even, draft-free heat designed and installed by MRI.`,
    keywords: ["in-floor heating Mankato", "radiant floor heat", "heated floors", "Uponor", "garage floor heat"],
    service: { type: "Radiant in-floor heating installation", audience: "Residential" },
    priority: 0.8,
  },
  "/residential/indoor-air-quality": {
    title: `Indoor Air Quality in ${location}`,
    description: `Whole-home air filtration, humidifiers and dehumidifiers from Lennox Healthy Climate, installed by MRI in ${location}. Cleaner air and balanced humidity year-round.`,
    keywords: ["indoor air quality Mankato", "whole-home humidifier", "dehumidifier", "air filtration", "Lennox Healthy Climate"],
    service: { type: "Indoor air quality", audience: "Residential" },
    priority: 0.7,
  },
  "/residential/new-homes-remodels": {
    title: "Plumbing & HVAC for New Homes & Remodels",
    description: `Plumbing, heating, cooling and in-floor heat for new homes, additions, basement finishes and remodels in ${location}. Free estimates, working with you or your builder.`,
    keywords: ["new construction plumbing", "remodel plumbing Mankato", "basement finish HVAC", "new home HVAC"],
    service: { type: "Plumbing and HVAC for new construction and remodels", audience: "Residential" },
    priority: 0.7,
  },

  /* Commercial */
  "/commercial": {
    title: "Commercial Plumbing & HVAC Contractor in Mankato",
    description:
      "Mechanical contractor for Southern Minnesota general contractors and businesses: commercial plumbing, HVAC, design-build and service agreements for new construction and remodels.",
    keywords: ["commercial mechanical contractor", "commercial HVAC Mankato", "commercial plumbing Mankato", "general contractor partner"],
    priority: 0.9,
  },
  "/commercial/plumbing": {
    title: `Commercial Plumbing Contractor in ${location}`,
    description:
      "Commercial plumbing for new construction, remodels and additions across Southern Minnesota. MRI partners with general contractors on schools, health care, retail and more.",
    keywords: ["commercial plumbing contractor", "commercial plumber Mankato", "new construction plumbing", "tenant improvement plumbing"],
    service: { type: "Commercial plumbing", audience: "Commercial" },
    priority: 0.8,
  },
  "/commercial/hvac": {
    title: `Commercial HVAC Contractor in ${location}`,
    description:
      "Commercial heating, cooling and ventilation for schools, clinics, retail, restaurants, hotels and churches across Southern Minnesota. Installation, replacement and retrofits.",
    keywords: ["commercial HVAC contractor", "rooftop unit replacement", "HVAC retrofit", "commercial heating and cooling"],
    service: { type: "Commercial HVAC installation and replacement", audience: "Commercial" },
    priority: 0.8,
  },
  "/commercial/design-build": {
    title: "Design-Build Mechanical Contractor in Mankato",
    description:
      "Design-build plumbing and HVAC for commercial projects in Southern Minnesota. MRI designs, prices and installs your mechanical systems under one contract.",
    keywords: ["design-build mechanical", "design-build HVAC", "design-build plumbing", "mechanical design Mankato"],
    service: { type: "Design-build mechanical contracting", audience: "Commercial" },
    priority: 0.7,
  },
  "/commercial/service-agreements": {
    title: "Commercial HVAC & Plumbing Service Agreements",
    description:
      "Preventive maintenance agreements for commercial heating, cooling and plumbing in Southern Minnesota. Scheduled visits, records of every inspection and 24/7 emergency service.",
    keywords: ["commercial HVAC maintenance", "preventive maintenance agreement", "commercial service contract Mankato"],
    service: { type: "Commercial HVAC and plumbing maintenance", audience: "Commercial" },
    priority: 0.7,
  },
  "/commercial/projects": {
    title: "Commercial Projects",
    description:
      "Commercial plumbing and HVAC projects by MRI across Southern Minnesota: schools, clinics, retail, offices, hotels and apartments, restaurants and churches.",
    keywords: ["commercial plumbing projects", "HVAC projects Mankato", "mechanical contractor portfolio"],
    priority: 0.6,
  },
  "/commercial/request-a-bid": {
    title: "Request a Bid",
    description:
      "General contractors and owners: send plans and specs to Mechanical Resources, Inc. for a commercial plumbing or HVAC bid in Southern Minnesota.",
    keywords: ["plumbing bid", "HVAC bid", "mechanical bid Mankato"],
    priority: 0.6,
  },

  /* Standalone */
  "/emergency": {
    title: "24/7 Emergency Plumbing & Heating in Mankato",
    description: `Plumbing or heating emergency in the Mankato area? Call MRI 24/7 at ${company.emergencyPhone}. What to do for no heat, burst pipes and water heater leaks while you wait.`,
    keywords: ["emergency plumber Mankato", "24 hour furnace repair", "no heat", "burst pipe", "emergency HVAC"],
    service: { type: "Emergency plumbing and heating repair", audience: "Residential" },
    priority: 0.8,
  },
  "/maintenance-plans": {
    title: "HVAC & Plumbing Maintenance Plans",
    description: `Routine maintenance plans for your furnace, air conditioner and plumbing from MRI in ${location}. Keep systems efficient and catch small problems early.`,
    keywords: ["furnace maintenance plan", "HVAC tune-up", "AC tune-up Mankato", "maintenance agreement"],
    service: { type: "HVAC maintenance plans", audience: "Residential" },
    priority: 0.6,
  },
  "/financing": {
    title: "Furnace & AC Financing and Rebates",
    description: `Financing options, Energy Star rebates and rebate paperwork help on new furnaces, air conditioners, heat pumps and water heaters from MRI in ${location}.`,
    keywords: ["HVAC financing", "furnace financing", "Energy Star rebates", "HVAC rebates Minnesota"],
    priority: 0.6,
  },
  "/service-area": {
    title: "Service Area: Mankato & Southern Minnesota",
    description:
      "MRI serves homes and businesses in Mankato and the surrounding Southern Minnesota area with plumbing, heating and cooling.",
    keywords: ["Mankato", "St. Peter", "Lake Crystal", "Eagle Lake", "plumber near me", "HVAC near me"],
    priority: 0.6,
  },
  "/contact": {
    title: "Contact Us",
    description: `Contact ${company.name} in ${location}. Call ${company.phone}, request an estimate online, or visit us at ${company.address.street}. 24-hour emergency service.`,
    keywords: ["contact MRI", "request an estimate", "Mankato HVAC phone number"],
    priority: 0.7,
  },

  /* About */
  "/about": {
    title: "About Us",
    description:
      "Mechanical Resources, Inc. is a Mankato plumbing, heating and cooling contractor for homeowners, businesses and general contractors. Licensed, bonded and insured, with award-winning safety.",
    keywords: ["about Mechanical Resources", "Mankato mechanical contractor", "licensed bonded insured"],
    priority: 0.5,
  },
  "/about/team": {
    title: "Our Team",
    description:
      "Meet the managers behind Mechanical Resources, Inc. in Mankato, MN: decades of plumbing, HVAC, estimating and project management experience.",
    priority: 0.4,
  },
  "/careers": {
    title: "Careers",
    description:
      "Careers at Mechanical Resources, Inc. in Mankato, MN. No open positions right now, but we're always glad to hear from skilled plumbers and HVAC technicians.",
    keywords: ["plumber jobs Mankato", "HVAC technician jobs", "plumbing apprentice"],
    priority: 0.3,
  },
  "/privacy": {
    title: "Privacy Policy",
    description: "How Mechanical Resources, Inc. handles the information you share through this website.",
    priority: 0.1,
  },
} satisfies Record<string, PageSeo>

export type PagePath = keyof typeof pages

/** An absolute URL on the public site. */
export function absoluteUrl(path = "/") {
  return path === "/" ? siteUrl : `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`
}

/** The share image for a page: a branded card with its title, from app/og/route.tsx. */
function shareImage(title: string) {
  return {
    url: `/og?title=${encodeURIComponent(title)}`,
    width: 1200,
    height: 630,
    alt: title,
  }
}

/** Full metadata for one page: title, description, keywords, canonical URL, social cards. */
export function pageMetadata(path: PagePath): Metadata {
  const page: PageSeo = pages[path]
  const shareTitle = page.absoluteTitle ? company.name : page.title
  const image = shareImage(shareTitle)

  return {
    title: page.absoluteTitle ? { absolute: page.title } : page.title,
    description: page.description,
    keywords: [...(page.keywords ?? []), ...baseKeywords],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: company.name,
      url: path,
      title: page.title,
      description: page.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [image],
    },
    ...(page.noIndex && { robots: { index: false, follow: true } }),
  }
}

/* ------------------------------------------------------------------ */
/* Structured data (JSON-LD), rendered with <JsonLd>.                  */
/* ------------------------------------------------------------------ */

const businessId = `${siteUrl}/#business`

/** The business itself: name, address, phone, hours. Rendered once, in the root layout. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["HVACBusiness", "Plumber"],
    "@id": businessId,
    name: company.name,
    alternateName: company.shortName,
    url: siteUrl,
    logo: absoluteUrl("/mri_logo.jpg"),
    image: absoluteUrl("/mri-office.jpg"),
    telephone: `+1-${company.phone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.zip,
      addressCountry: "US",
    },
    // Keep in step with company.hours.
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "16:30",
      },
    ],
    // TODO(MRI): full list of towns and counties (content question 6).
    areaServed: ["Mankato", "St. Peter", "Lake Crystal", "Eagle Lake"].map((name) => ({
      "@type": "City",
      name,
    })),
    // Profiles that are also MRI. TODO(MRI): add the Google Business Profile URL once known.
    sameAs: Object.values(company.social),
    ...(company.foundedYear && { foundingDate: String(company.foundedYear) }),
    ...(company.email && { email: company.email }),
  }
}

/** Service structured data for a service page, tied back to the business. */
export function serviceJsonLd(path: PagePath) {
  const page: PageSeo = pages[path]
  if (!page.service) return null

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    serviceType: page.service.type,
    description: page.description,
    url: absoluteUrl(path),
    provider: { "@id": businessId },
    areaServed: { "@type": "AdministrativeArea", name: "Southern Minnesota" },
    audience: { "@type": "Audience", audienceType: page.service.audience },
  }
}

/** Breadcrumb trail structured data. The current page needs no URL. */
export function breadcrumbJsonLd(crumbs: { title: string; href: string }[], current: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ...crumbs.map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: crumb.title,
        item: absoluteUrl(crumb.href),
      })),
      { "@type": "ListItem", position: crumbs.length + 1, name: current },
    ],
  }
}

/** Every indexable page, for app/sitemap.ts. */
export function sitemapEntries(): MetadataRoute.Sitemap {
  return (Object.entries(pages) as [PagePath, PageSeo][])
    .filter(([, page]) => !page.noIndex)
    .map(([path, page]) => ({
      url: absoluteUrl(path),
      priority: page.priority ?? 0.5,
    }))
}
