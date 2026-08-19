import { TopologyCanvas } from "@/components/diagrams/topology-canvas"
import { Section } from "@/components/layout/section"
import { Reveal } from "@/components/primitives/reveal"
import { SectionHeader } from "@/components/primitives/section-header"
import { Split, SplitCopy, SplitMedia } from "@/components/primitives/split"
import { infrastructure } from "@/content/home"

export function InfrastructureMap() {
  return (
    <Section id="infrastructure" tone="dark" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" />
      <div className="relative">
        <Split>
          <SplitCopy>
            <Reveal>
              <SectionHeader
                tone="dark"
                overline={infrastructure.overline}
                title={infrastructure.title}
                lead={infrastructure.lead}
              />
            </Reveal>
          </SplitCopy>
          <SplitMedia>
            <Reveal delay={0.1}>
              <TopologyCanvas />
            </Reveal>
          </SplitMedia>
        </Split>
      </div>
    </Section>
  )
}
