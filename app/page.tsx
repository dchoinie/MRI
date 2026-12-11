import type { Metadata } from "next"
import { AudiencePaths } from "@/components/home/audience-paths"
import { EmergencyBand } from "@/components/home/emergency-band"
import { FinancingMaintenance } from "@/components/home/financing-maintenance"
import { Hero, StatsStrip } from "@/components/home/hero"
import { LocalTeam } from "@/components/home/local-team"
import { ProjectsShowcase } from "@/components/home/projects-showcase"
import { Brands, Reviews } from "@/components/home/social-proof"
import { WhyMri } from "@/components/home/why-mri"
import { PageTransition } from "@/components/site/page-transition"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata("/")

/**
 * Home page. Order follows the content plan: who we are → which path is yours →
 * why us → emergencies → proof (projects) → money (financing/maintenance) →
 * brands → reviews → local team. The footer's CTA band closes the page.
 */
export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <StatsStrip />
      <AudiencePaths />
      <WhyMri />
      <EmergencyBand />
      <ProjectsShowcase />
      <FinancingMaintenance />
      <Brands />
      <Reviews />
      <LocalTeam />
    </PageTransition>
  )
}
