import { ArrowUpRight } from "lucide-react"
import { Section } from "@/components/layout/section"
import { CardSurface } from "@/components/primitives/card-surface"
import { Reveal } from "@/components/primitives/reveal"
import { SectionHeader } from "@/components/primitives/section-header"
import { solutions } from "@/content/home"

export function SolutionsIndex() {
  return (
    <Section id="solutions" tone="light" className="pt-4 lg:pt-8">
      <Reveal>
        <SectionHeader
          overline={solutions.overline}
          title={solutions.title}
          lead={solutions.lead}
        />
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {solutions.items.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.04}>
            <CardSurface href={item.href} className="h-full">
              <p className="font-mono text-[12px] text-charcoal-500">{item.index}</p>
              <div className="mt-4 flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold tracking-[-0.01em] text-charcoal-900">
                  {item.title}
                </h3>
                <ArrowUpRight className="size-4 shrink-0 text-charcoal-500" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-700">
                {item.body}
              </p>
            </CardSurface>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
