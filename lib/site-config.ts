import type { LucideIcon } from "lucide-react"
import {
  Building2,
  ClipboardCheck,
  DraftingCompass,
  Fan,
  FileUp,
  Flame,
  HardHat,
  Heater,
  House,
  Info,
  Snowflake,
  Users,
  Waves,
  Wind,
  Wrench,
} from "lucide-react"

/**
 * Company details shown in the header and footer.
 * Values marked TODO are waiting on answers from MRI (docs/content-plan.md §5).
 */
export const company = {
  name: "Mechanical Resources, Inc.",
  shortName: "MRI",
  tagline: "Plumbing, heating & cooling for Mankato homes and businesses.",
  phone: "507-388-7774",
  phoneHref: "tel:+15073887774",
  // TODO(MRI): confirm whether there's a separate after-hours number.
  emergencyPhone: "507-388-7774",
  emergencyPhoneHref: "tel:+15073887774",
  // TODO(MRI): public email address (content question 8).
  email: null as string | null,
  address: {
    street: "20 Map Drive",
    city: "Mankato",
    state: "MN",
    zip: "56001",
  },
  mapHref: "https://www.google.com/maps/search/?api=1&query=20+Map+Drive+Mankato+MN+56001",
  hours: "Mon–Fri 8:00am–4:30pm",
  // TODO(MRI): founding year (content question 1).
  foundedYear: null as number | null,
  credentials: ["Licensed, Bonded & Insured", "Lennox Authorized Dealer"],
  /** Social profiles: shown in the footer and listed in the business structured data. */
  social: {
    facebook: "https://www.facebook.com/mechanicalresources",
  },
  /** Rounded marketing figure; the old site lists 78 commercial clients. Bump as it grows. */
  clientsServed: "80+",
} as const

export type NavLink = {
  title: string
  href: string
  description?: string
  icon?: LucideIcon
}

export type NavGroup = {
  title: string
  href: string
  /** Short intro shown in the dropdown's feature panel. */
  blurb: string
  items: NavLink[]
  /** Call to action shown at the bottom of the dropdown. */
  cta?: NavLink
}

export const residentialNav: NavGroup = {
  title: "Residential",
  href: "/residential",
  blurb: "Repairs, replacements and new installs for your home's heating, cooling and plumbing.",
  items: [
    { title: "Heating", href: "/residential/heating", description: "Furnaces & heat pumps", icon: Flame },
    { title: "Cooling", href: "/residential/cooling", description: "Central air repair & replacement", icon: Snowflake },
    { title: "Plumbing", href: "/residential/plumbing", description: "Repairs, fixtures & faucets", icon: Wrench },
    { title: "Water Heaters", href: "/residential/water-heaters", description: "Repair & replacement", icon: Heater },
    { title: "In-Floor Heating", href: "/residential/radiant-heating", description: "Radiant heat by Uponor", icon: Waves },
    { title: "Indoor Air Quality", href: "/residential/indoor-air-quality", description: "Filtration & humidity", icon: Wind },
    { title: "New Homes & Remodels", href: "/residential/new-homes-remodels", description: "Plumbing & HVAC for builds", icon: House },
  ],
  cta: { title: "Request a free estimate", href: "/contact" },
}

export const commercialNav: NavGroup = {
  title: "Commercial",
  href: "/commercial",
  blurb: "Mechanical contractor for general contractors, property managers and businesses.",
  items: [
    { title: "Commercial Plumbing", href: "/commercial/plumbing", description: "New construction & remodels", icon: Wrench },
    { title: "Commercial HVAC", href: "/commercial/hvac", description: "Install, replace & retrofit", icon: Fan },
    { title: "Design-Build", href: "/commercial/design-build", description: "Start-to-finish solutions", icon: DraftingCompass },
    { title: "Service Agreements", href: "/commercial/service-agreements", description: "Preventive maintenance", icon: ClipboardCheck },
    { title: "Projects", href: "/commercial/projects", description: "Schools, health care, retail & more", icon: Building2 },
  ],
  cta: { title: "Request a bid", href: "/commercial/request-a-bid", icon: FileUp },
}

export const aboutNav: NavGroup = {
  title: "About",
  href: "/about",
  blurb: "A Mankato mechanical contractor focused on long-term customer relationships.",
  items: [
    { title: "About MRI", href: "/about", description: "Our story, credentials & safety", icon: Info },
    { title: "Our Team", href: "/about/team", description: "Meet the people behind MRI", icon: Users },
    // TODO(MRI): keep only if MRI wants a Careers page (feature question 5).
    { title: "Careers", href: "/careers", description: "Join our crew", icon: HardHat },
  ],
}

/** Top-level navigation, in display order. Groups render as dropdowns. */
export const mainNav: (NavGroup | NavLink)[] = [
  residentialNav,
  commercialNav,
  { title: "Financing", href: "/financing" },
  aboutNav,
  { title: "Contact", href: "/contact" },
]

export const isNavGroup = (item: NavGroup | NavLink): item is NavGroup =>
  "items" in item

/** Extra footer links that aren't in the main menu. */
export const footerCompanyLinks: NavLink[] = [
  { title: "About MRI", href: "/about" },
  { title: "Our Team", href: "/about/team" },
  { title: "Projects", href: "/commercial/projects" },
  { title: "Maintenance Plans", href: "/maintenance-plans" },
  { title: "Financing & Rebates", href: "/financing" },
  { title: "Service Area", href: "/service-area" },
  { title: "Careers", href: "/careers" },
  { title: "Contact", href: "/contact" },
]

export const estimateHref = "/contact"
export const emergencyHref = "/emergency"
