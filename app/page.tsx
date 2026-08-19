import { CloudChapter } from "@/components/home/cloud-chapter"
import { FinalCta } from "@/components/home/final-cta"
import { Hero } from "@/components/home/hero"
import { IndustriesRail } from "@/components/home/industries-rail"
import { InfrastructureMap } from "@/components/home/infrastructure-map"
import { ManagedITChapter } from "@/components/home/managed-it-chapter"
import { PartnersRow } from "@/components/home/partners-row"
import { ProcessTimeline } from "@/components/home/process-timeline"
import { SecurityChapter } from "@/components/home/security-chapter"
import { SolutionsIndex } from "@/components/home/solutions-index"
import { TrustBar } from "@/components/home/trust-bar"
import { WhyThunderEdge } from "@/components/home/why-thunder-edge"

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <TrustBar />
      <SolutionsIndex />
      <InfrastructureMap />
      <ManagedITChapter />
      <CloudChapter />
      <SecurityChapter />
      <WhyThunderEdge />
      <IndustriesRail />
      <ProcessTimeline />
      <PartnersRow />
      <FinalCta />
    </main>
  )
}
