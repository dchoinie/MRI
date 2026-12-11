import type { LucideIcon } from "lucide-react"
import { Building2, Church, GraduationCap, HeartPulse, Hotel, ShoppingBag, UtensilsCrossed } from "lucide-react"

/**
 * Past commercial clients, copied verbatim from mrimankato.com/new-projects/ (scraped 10 Dec 2026).
 * TODO(MRI): confirm the list; some businesses have closed or rebranded (content question 16).
 * `featured` marks names shown on the home page: chosen as recognizable and still operating.
 */
export type ProjectSector = {
  name: string
  slug: string
  clients: { name: string; featured?: boolean }[]
}

export const projectSectors: ProjectSector[] = [
  {
    name: "Schools",
    slug: "schools",
    clients: [
      { name: "Eagle Lake Elementary" },
      { name: "Lake Crystal Welcome Memorial" },
      { name: "Rasmussen Business College", featured: true },
      { name: "Gustavus Stadium", featured: true },
      { name: "Cosmetology Center" },
      { name: "Mathnasium" },
    ],
  },
  {
    name: "Health Care",
    slug: "health-care",
    clients: [
      { name: "Mankato Clinic-St. Peter", featured: true },
      { name: "Mankato Clinic Madison East" },
      { name: "Commerce Drive Dental" },
      { name: "Dumke Dental" },
      { name: "Pooley Dental" },
      { name: "Wornson-Polzin Dental" },
      { name: "Mankato Clinic-Sleep Lab" },
      { name: "Biolife Plasma Resources", featured: true },
      { name: "Valley View Dental" },
      { name: "Andrews Chiropractic" },
      { name: "Autumn Grace" },
      { name: "Harry Meyering Center" },
      { name: "Mankato House" },
    ],
  },
  {
    name: "Retail",
    slug: "retail",
    clients: [
      { name: "River Hills Mall", featured: true },
      { name: "Music Mart" },
      { name: "Fantastic Sam's" },
      { name: "Dollar Tree", featured: true },
      { name: "Blockbuster Video" },
      { name: "J. Long" },
      { name: "Tan America" },
      { name: "New York & Company" },
      { name: "Select Comfort" },
      { name: "Dance Express" },
      { name: "Gander Mountain" },
      { name: "Stadium Center" },
      { name: "X-Force Fitness Center" },
      { name: "Westwood Mall" },
      { name: "Snap Fitness", featured: true },
    ],
  },
  {
    name: "Commercial & Office",
    slug: "commercial",
    clients: [
      { name: "Landkamer Building" },
      { name: "Edward Jones", featured: true },
      { name: "Pioneer Bank", featured: true },
      { name: "Pioneer Seed" },
      { name: "Kato Cable" },
      { name: "Capstone Press", featured: true },
      { name: "EI Microcircuits" },
      { name: "Larson Allen, CPA" },
      { name: "MN Truck & Tractor" },
      { name: "Reitan Law" },
      { name: "B. Stark Printing" },
      { name: "City Auto Glass" },
      { name: "Eagle Lake Public Works" },
      { name: "N. Mankato Recycling" },
      { name: "Pork Producers" },
      { name: "Eskens Law" },
      { name: "Giggles & Wiggles Daycare" },
      { name: "Downs Food Group" },
      { name: "Soybean Growers" },
      { name: "Realtor Association" },
      { name: "210 Madison Avenue" },
      { name: "Ameriprise Financial", featured: true },
      { name: "Farrish Professional Building" },
      { name: "North Center International Truck" },
      { name: "Champion Auto" },
      { name: "Wells Federal" },
    ],
  },
  {
    name: "Hotels & Apartments",
    slug: "hotels-apartments",
    clients: [
      { name: "Microtel", featured: true },
      { name: "AmericInn", featured: true },
      { name: "James Avenue 8-Plexes" },
      { name: "Highland Hills" },
      { name: "Stadium Heights 12 Plexes-(7)" },
      { name: "Jacob Heights 4 & 6 Plexes" },
    ],
  },
  {
    name: "Restaurants",
    slug: "restaurants",
    clients: [
      { name: "Grizzly's" },
      { name: "Green Mill", featured: true },
      { name: "Olive Garden", featured: true },
      { name: "Famous Dave's", featured: true },
      { name: "Toppers Pizza" },
      { name: "Wow Zone Family Entertainment Center" },
    ],
  },
  {
    name: "Churches",
    slug: "churches",
    clients: [
      { name: "Good Shepherd Church" },
      { name: "Epiphany Church" },
      { name: "Bethel Baptist Church" },
      { name: "Cleveland Church of Christ" },
      { name: "Church of Holy Communion" },
      { name: "Trinity Lutheran Church", featured: true },
    ],
  },
]

export const totalClients = projectSectors.reduce((n, s) => n + s.clients.length, 0)

export const featuredClients = projectSectors.flatMap((s) =>
  s.clients.filter((c) => c.featured).map((c) => c.name)
)

/** Icon for each sector slug; falls back to a generic building. */
export const sectorIcons: Record<string, LucideIcon> = {
  schools: GraduationCap,
  "health-care": HeartPulse,
  retail: ShoppingBag,
  commercial: Building2,
  "hotels-apartments": Hotel,
  restaurants: UtensilsCrossed,
  churches: Church,
}
