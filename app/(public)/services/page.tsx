import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/layout/container";
import { PageHero, pageMeta } from "@/components/layout/page-hero";

export const metadata = pageMeta(
  "Services",
  "Web hosting, website design, cloud VPS and DaaS, networking, switches, and software licensing from Thunder Edge Technologies.",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Infrastructure, cloud, and the IT your office actually uses."
        copy="Four practices. One team. Built so sales and operations are not waiting on a vendor chain."
        actions={<ButtonLink href="/enquiry">Request a consultation</ButtonLink>}
      />
      <Section>
        <Container className="grid gap-6 lg:grid-cols-2">
          {services.map((s, i) => (
            <article key={s.slug} className="border border-line p-8">
              <p className="font-mono text-xs text-muted">0{i + 1}</p>
              <h2 className="display mt-3 text-2xl font-semibold text-navy-900">
                {s.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">{s.summary}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {s.points.map((p) => (
                  <li key={p} className="text-ink">
                    — {p}
                  </li>
                ))}
              </ul>
              <Link
                href={s.href}
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue-600"
              >
                Open {s.nav} <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </Container>
      </Section>
    </>
  );
}
