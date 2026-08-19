import { ArrowRight } from "lucide-react"
import { StackDiagram } from "@/components/diagrams/stack-diagram"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/layout/section"
import { Reveal } from "@/components/primitives/reveal"
import { SectionHeader } from "@/components/primitives/section-header"
import { Split, SplitCopy, SplitMedia } from "@/components/primitives/split"
import { cloud } from "@/content/home"

export function CloudChapter() {
  return (
    <Section id="cloud" tone="light">
      <Split reverse>
        <SplitCopy>
          <Reveal>
            <SectionHeader overline={cloud.overline} title={cloud.title} />
            <p className="mt-5 text-base leading-relaxed text-charcoal-700">
              {cloud.body}
            </p>
            <ul className="mt-8 space-y-4">
              {cloud.links.map((link) => (
                <li key={link.label} className="border-t border-neutral-100 pt-4 first:border-t-0 first:pt-0">
                  <p className="text-sm font-semibold text-charcoal-900">{link.label}</p>
                  <p className="mt-1 text-sm text-charcoal-700">{link.body}</p>
                </li>
              ))}
            </ul>
            <Button asChild className="mt-8" variant="secondary">
              <a href={cloud.cta.href}>
                {cloud.cta.label}
                <ArrowRight />
              </a>
            </Button>
          </Reveal>
        </SplitCopy>
        <SplitMedia>
          <Reveal delay={0.08}>
            <StackDiagram />
          </Reveal>
        </SplitMedia>
      </Split>
    </Section>
  )
}
