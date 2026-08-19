import { Section } from "@/components/layout/section"
import { Reveal } from "@/components/primitives/reveal"
import { SectionHeader } from "@/components/primitives/section-header"
import { process as processContent } from "@/content/home"

export function ProcessTimeline() {
  return (
    <Section id="process" tone="light">
      <Reveal>
        <SectionHeader
          overline={processContent.overline}
          title={processContent.title}
          lead={processContent.lead}
        />
      </Reveal>
      <ol className="mt-14 grid gap-0 md:grid-cols-5">
        {processContent.steps.map((step, index) => (
          <li
            key={step.title}
            className="relative border-t border-neutral-200 py-8 md:border-t-0 md:border-l md:px-6 md:py-0 first:md:border-l-0 first:md:pl-0"
          >
            <Reveal delay={index * 0.05}>
              <p className="font-mono text-[12px] text-charcoal-500">{step.index}</p>
              <h3 className="mt-4 text-lg font-semibold text-charcoal-900">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-700">
                {step.body}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
