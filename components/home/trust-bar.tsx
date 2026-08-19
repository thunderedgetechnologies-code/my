import { Section } from "@/components/layout/section"
import { CardMetric } from "@/components/primitives/card-surface"
import { Reveal } from "@/components/primitives/reveal"
import { trust } from "@/content/home"

export function TrustBar() {
  return (
    <Section tone="light" className="py-12 lg:py-16">
      <Reveal>
        <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((item, index) => (
            <CardMetric
              key={item.kicker}
              value={item.kicker}
              label={item.title}
              body={item.body}
              className={
                index < trust.length - 1
                  ? "border-b border-neutral-100 sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
                  : ""
              }
            />
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
