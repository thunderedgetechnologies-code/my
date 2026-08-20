import { services } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { pageMeta } from "@/components/layout/page-hero";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = pageMeta(
  "Who we are",
  "Thunder Edge Technologies is a Bengaluru IT company for web hosting, website design, cloud services, and corporate infrastructure.",
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Thunder Edge Technologies"
        title="Engineering practical technology for commercial operations."
        copy="We integrate hosting, cloud, networks, and licensing so businesses can change without rebuilding their stack every year."
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display text-3xl font-semibold text-navy-900">
              Built in Bengaluru, delivered with a named team.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted">
              Thunder Edge Technologies works from WeWork Embassy TechVillage in
              Bellandur. The work is unglamorous on purpose: keep sites up, keep
              desktops available, keep licences valid, and make sure the network
              in the office is not the reason a sale stalls.
            </p>
            <p className="mt-4 text-base leading-7 text-muted">
              Alongside infrastructure we operate ELVIXAA, a premium fashion
              jewellery brand, and we are preparing a dedicated 3D-printing
              house. Same company, different product lines — one standard for
              how we treat customers.
            </p>
          </div>
          <div className="bg-navy-900 p-8 text-white sm:p-10">
            <p className="eyebrow text-cyan-300">Principles</p>
            <ul className="mt-6 space-y-5">
              {[
                ["Clarity over theatre", "You get a written scope, not a slide full of logos."],
                ["Operate what we sell", "Hosting, cloud, and IT are staffed — not flipped to a nameless ticket queue."],
                ["Brands with a backbone", "ELVIXAA and the upcoming print studio sit on the same operational discipline."],
              ].map(([t, c]) => (
                <li key={t}>
                  <p className="font-semibold">{t}</p>
                  <p className="mt-1 text-sm leading-6 text-white/65">{c}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
      <Section className="bg-paper">
        <Container>
          <h2 className="display text-3xl font-semibold text-navy-900">
            Capabilities
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={s.href}
                className="border border-line bg-white p-6 hover:border-blue-600"
              >
                <p className="eyebrow text-blue-600">{s.eyebrow}</p>
                <h3 className="mt-3 text-xl font-semibold text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                  View service <ArrowRight className="size-4" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink href="/enquiry">Work with us</ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
