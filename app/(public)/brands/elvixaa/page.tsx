import { pageMeta } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/layout/container";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { ButtonLink } from "@/components/ui/button";

export const metadata = pageMeta(
  "ELVIXAA",
  "ELVIXAA is the premium fashion jewellery house of Thunder Edge Technologies. Request a private viewing.",
);

export default function ElvixaaPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#120e09] pt-36 pb-20 text-[#f7f1e6] lg:pt-44">
        <div className="pointer-events-none absolute inset-0 opacity-40 hero-glow" />
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <p className="text-xs tracking-[0.42em] text-gold-400 uppercase">
            House of Thunder Edge
          </p>
          <h1 className="mt-6 font-[family-name:var(--font-luxury)] text-6xl font-medium sm:text-7xl">
            ELVIXAA
          </h1>
          <p className="mt-3 text-sm tracking-[0.38em] uppercase text-gold-400">
            Premium fashion jewels
          </p>
          <p className="mx-auto mt-8 max-w-xl text-base leading-8 text-[#f7f1e6]/70">
            Pieces composed for light, line, and occasion — not seasonal noise.
            ELVIXAA is our jewellery house: designed with the same discipline we
            bring to infrastructure, expressed as adornment.
          </p>
          <div className="mt-10 flex justify-center gap-3">
            <ButtonLink href="#viewing" variant="gold">
              Request a viewing
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Speak with the house
            </ButtonLink>
          </div>
        </div>
      </section>
      <Section className="bg-cream">
        <Container className="grid gap-12 lg:grid-cols-3">
          {[
            ["Form", "Silhouettes that read clearly across a room and still reward a closer look."],
            ["Finish", "Metals and stones specified for wear — evenings, travel, and the ordinary Tuesday."],
            ["Atelier", "Limited releases rather than endless drops. Enquire for what is currently in house."],
          ].map(([t, c]) => (
            <article key={t}>
              <p className="font-[family-name:var(--font-luxury)] text-3xl text-navy-900">
                {t}
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">{c}</p>
            </article>
          ))}
        </Container>
      </Section>
      <Section id="viewing">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow text-gold-500">Private viewing</p>
            <h2 className="mt-3 font-[family-name:var(--font-luxury)] text-4xl text-navy-900">
              Tell us the occasion.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Share a date, a preferred metal, and whether you are buying for
              yourself or as a gift. We will respond with what is available and
              how to see it.
            </p>
          </div>
          <div className="border border-line bg-paper p-6 sm:p-8">
            <EnquiryForm
              defaultType="elvixaa"
              defaultService="ELVIXAA — Fashion Jewels"
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
