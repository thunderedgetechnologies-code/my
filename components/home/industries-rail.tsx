import { Section } from "@/components/layout/section"
import { Reveal } from "@/components/primitives/reveal"
import { SectionHeader } from "@/components/primitives/section-header"
import { industries } from "@/content/home"

export function IndustriesRail() {
  return (
    <Section id="industries" tone="mute">
      <Reveal>
        <SectionHeader
          overline={industries.overline}
          title={industries.title}
          lead={industries.lead}
        />
      </Reveal>
      <ul className="mt-12 divide-y divide-neutral-200 border-y border-neutral-200">
        {industries.items.map((item, index) => (
          <li key={item}>
            <Reveal delay={index * 0.03}>
              <div className="flex items-baseline justify-between gap-6 py-5">
                <span className="text-xl font-semibold tracking-[-0.01em] text-charcoal-900 sm:text-2xl">
                  {item}
                </span>
                <span className="font-mono text-[11px] text-charcoal-500">
                  0{index + 1}
                </span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
