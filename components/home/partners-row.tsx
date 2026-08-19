import { Section } from "@/components/layout/section"
import { Reveal } from "@/components/primitives/reveal"
import { SectionHeader } from "@/components/primitives/section-header"
import { partnersSection } from "@/content/home"

export function PartnersRow() {
  return (
    <Section id="partners" tone="light" className="pt-8">
      <Reveal>
        <SectionHeader
          overline={partnersSection.overline}
          title={partnersSection.title}
          lead={partnersSection.lead}
        />
      </Reveal>
      <Reveal delay={0.08}>
        <ul className="mt-12 flex flex-wrap items-center gap-x-12 gap-y-6 border-t border-neutral-100 pt-10">
          {partnersSection.names.map((name) => (
            <li
              key={name}
              className="text-2xl font-semibold tracking-[-0.02em] text-charcoal-900"
            >
              {name}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
