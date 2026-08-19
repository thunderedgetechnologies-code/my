import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/layout/section"
import { Checklist } from "@/components/primitives/checklist"
import { Reveal } from "@/components/primitives/reveal"
import { SectionHeader } from "@/components/primitives/section-header"
import { Split, SplitCopy, SplitMedia } from "@/components/primitives/split"
import { managedIt } from "@/content/home"

export function ManagedITChapter() {
  return (
    <Section id="managed-it" tone="mute">
      <Split>
        <SplitCopy>
          <Reveal>
            <SectionHeader
              overline={managedIt.overline}
              title={managedIt.title}
            />
            <p className="mt-5 text-base leading-relaxed text-charcoal-700">
              {managedIt.body}
            </p>
            <div className="mt-8">
              <Checklist items={managedIt.includes} />
            </div>
            <Button asChild className="mt-8" variant="secondary">
              <a href={managedIt.cta.href}>
                {managedIt.cta.label}
                <ArrowRight />
              </a>
            </Button>
          </Reveal>
        </SplitCopy>
        <SplitMedia>
          <Reveal delay={0.08}>
            <ol className="rounded-xl border border-neutral-200 bg-white">
              {managedIt.steps.map((step) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[auto_1fr] gap-4 border-b border-neutral-100 px-6 py-5 last:border-b-0"
                >
                  <span className="font-mono text-[12px] text-charcoal-500">
                    {step.index}
                  </span>
                  <div>
                    <p className="font-semibold text-charcoal-900">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal-700">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </SplitMedia>
      </Split>
    </Section>
  )
}
