import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/layout/section"
import { CardSurface } from "@/components/primitives/card-surface"
import { Reveal } from "@/components/primitives/reveal"
import { SectionHeader } from "@/components/primitives/section-header"
import { Split, SplitCopy, SplitMedia } from "@/components/primitives/split"
import { security } from "@/content/home"

export function SecurityChapter() {
  return (
    <Section id="cybersecurity" tone="mute">
      <Split>
        <SplitCopy>
          <Reveal>
            <SectionHeader overline={security.overline} title={security.title} />
            <p className="mt-5 text-base leading-relaxed text-charcoal-700">
              {security.body}
            </p>
            <Button asChild className="mt-8" variant="secondary">
              <a href={security.cta.href}>
                {security.cta.label}
                <ArrowRight />
              </a>
            </Button>
          </Reveal>
        </SplitCopy>
        <SplitMedia>
          <div className="grid gap-4 sm:grid-cols-2">
            {security.capabilities.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <CardSurface className="h-full">
                  <p className="font-mono text-[11px] tracking-[0.12em] text-charcoal-500 uppercase">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-charcoal-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
                    {item.body}
                  </p>
                </CardSurface>
              </Reveal>
            ))}
          </div>
        </SplitMedia>
      </Split>
    </Section>
  )
}
