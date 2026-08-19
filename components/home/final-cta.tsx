import { ArrowRight } from "lucide-react"
import { ContactForm } from "@/components/forms/contact-form"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/layout/section"
import { Reveal } from "@/components/primitives/reveal"
import { finalCta } from "@/content/home"

export function FinalCta() {
  return (
    <Section id="contact" tone="dark" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" />
      <div className="relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-[12px] font-medium tracking-[0.12em] text-white/55 uppercase before:h-px before:w-4 before:bg-signal">
              {finalCta.overline}
            </p>
            <h2 className="mt-4 text-[28px] leading-[1.18] font-bold tracking-[-0.02em] text-white lg:text-4xl">
              {finalCta.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/64 lg:text-lg">
              {finalCta.lead}
            </p>
            <Button asChild variant="inverse-secondary" className="mt-8">
              <a href={finalCta.secondary.href}>
                {finalCta.secondary.label}
                <ArrowRight />
              </a>
            </Button>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <Reveal delay={0.08}>
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 lg:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
