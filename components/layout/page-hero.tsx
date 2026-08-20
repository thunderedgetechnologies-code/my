import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  copy,
  actions,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  actions?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-36 pb-16 text-white lg:pt-40 lg:pb-20">
      <div className="pointer-events-none absolute inset-0 grid-overlay" />
      <div className="pointer-events-none absolute inset-0 hero-glow" />
      <Container className="relative max-w-3xl">
        <p className="eyebrow text-cyan-300">{eyebrow}</p>
        <h1 className="display mt-4 text-4xl font-semibold sm:text-5xl">{title}</h1>
        {copy ? (
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/70">{copy}</p>
        ) : null}
        {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
      </Container>
    </section>
  );
}

export function ServiceLayout({
  eyebrow,
  title,
  copy,
  points,
  children,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  points: readonly string[];
  children?: React.ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        copy={copy}
        actions={
          <>
            <ButtonLink href="/enquiry">Request a quote</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Talk to us
            </ButtonLink>
          </>
        }
      />
      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_0.8fr]">
          <div>
            {children}
            <ul className="mt-8 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex gap-3 border-b border-line py-3 text-ink">
                  <span className="text-blue-600">—</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit border border-line bg-paper p-8">
            <p className="eyebrow text-blue-600">Next step</p>
            <h2 className="display mt-3 text-2xl font-semibold text-navy-900">
              Get a scoped proposal
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Share workloads, user counts, and timelines. We return a written
              option set — hosting, cloud, or on-prem — with commercial next
              steps.
            </p>
            <div className="mt-6">
              <ButtonLink href="/enquiry" className="w-full">
                Start an enquiry
              </ButtonLink>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}

export function splitCopy(className?: string) {
  return cn("text-base leading-7 text-muted", className);
}

export function pageMeta(title: string, description: string): Metadata {
  return { title, description };
}
