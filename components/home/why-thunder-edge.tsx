import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/layout/section"
import { CardSurface } from "@/components/primitives/card-surface"
import { Reveal } from "@/components/primitives/reveal"
import { SectionHeader } from "@/components/primitives/section-header"
import { why } from "@/content/home"
import { formatAddress } from "@/content/site"

export function WhyThunderEdge() {
  return (
    <Section id="why" tone="light">
      <Reveal>
        <SectionHeader overline={why.overline} title={why.title} lead={why.lead} />
      </Reveal>
      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {why.reasons.map((reason, index) => (
          <Reveal key={reason.title} delay={index * 0.06}>
            <CardSurface className="h-full">
              <p className="font-mono text-[12px] text-charcoal-500">0{index + 1}</p>
              <h3 className="mt-4 text-xl font-semibold text-charcoal-900">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-700">
                {reason.body}
              </p>
            </CardSurface>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.12}>
        <div className="mt-10 flex flex-col gap-6 border-t border-neutral-100 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm text-charcoal-700">{formatAddress()}</p>
          <Button asChild>
            <a href={why.cta.href}>
              {why.cta.label}
              <ArrowRight />
            </a>
          </Button>
        </div>
      </Reveal>
    </Section>
  )
}
