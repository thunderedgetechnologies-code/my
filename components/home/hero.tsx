import { ArrowRight } from "lucide-react"
import { TopologyFragment } from "@/components/diagrams/topology-fragment"
import { Button } from "@/components/ui/button"
import { hero } from "@/content/home"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pt-16 lg:pt-[72px]">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(28,39,64,0.85),transparent_55%)]" />

      <div className="relative mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 font-mono text-[12px] font-medium tracking-[0.12em] text-white/55 uppercase before:h-px before:w-4 before:bg-signal">
            {hero.overline}
          </p>
          <h1 className="mt-6 max-w-3xl text-[36px] leading-[1.05] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[68px]">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/64 lg:text-lg">
            {hero.lead}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="inverse" size="lg">
              <a href={hero.primaryCta.href}>
                {hero.primaryCta.label}
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="inverse-secondary" size="lg">
              <a href={hero.secondaryCta.href}>{hero.secondaryCta.label}</a>
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.12em] text-white/45 uppercase">
            {hero.micro.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="hidden lg:col-span-5 lg:block">
          <TopologyFragment className="mx-auto h-auto w-full max-w-md" />
        </div>
      </div>
    </section>
  )
}
