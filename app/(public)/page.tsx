import Image from "next/image";
import {
  ArrowRight,
  Cloud,
  LayoutTemplate,
  Network,
  Server,
} from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeader } from "@/components/layout/container";
import {
  brands,
  cloudProducts,
  itProducts,
  partners,
  processSteps,
  services,
} from "@/lib/content";
import { getSettings as loadSettings } from "@/lib/store";
import { EnquiryForm } from "@/components/forms/enquiry-form";

const icons = {
  server: Server,
  layout: LayoutTemplate,
  cloud: Cloud,
  network: Network,
};

export default function HomePage() {
  const settings = loadSettings();

  return (
    <>
      <Hero settings={settings} />
      <AboutStrip />
      <ServicesGrid />
      <CloudBand />
      <BrandsBand />
      <Process />
      <Partners />
      <ContactBand />
    </>
  );
}

function Hero({
  settings,
}: {
  settings: ReturnType<typeof loadSettings>;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-32 pb-10 text-white lg:pt-40">
      <div className="pointer-events-none absolute inset-0 grid-overlay" />
      <div className="pointer-events-none absolute inset-0 hero-glow" />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow text-cyan-300">{settings.heroEyebrow}</p>
          <h1 className="display mt-5 max-w-xl text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
            {settings.heroTitle}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/70 sm:text-lg">
            {settings.heroSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/enquiry">Get a free consultation</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore services
            </ButtonLink>
          </div>
        </div>
        <div className="grid gap-px bg-white/10 sm:grid-cols-2">
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <Link
                key={s.slug}
                href={s.href}
                className="group bg-navy-900/80 p-6 transition hover:bg-navy-800"
              >
                <Icon className="size-6 text-cyan-300" />
                <h2 className="mt-5 text-lg font-semibold">{s.title}</h2>
                <p className="mt-2 text-sm leading-6 text-white/60">{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-cyan-300">
                  Learn more <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
      <Container className="relative mt-14 grid grid-cols-2 border-t border-white/10 py-8 text-center sm:grid-cols-4">
        {[
          ["Hosting", "cPanel · Plesk · domains"],
          ["Cloud", "VPS · storage · DaaS"],
          ["Corporate IT", "Networks · licences"],
          ["House brands", "ELVIXAA · 3D print"],
        ].map(([k, v]) => (
          <div key={k} className="px-3 py-2">
            <p className="text-sm font-semibold">{k}</p>
            <p className="mt-1 text-xs text-white/50">{v}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}

function AboutStrip() {
  return (
    <Section>
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeader
            eyebrow="Who we are"
            title="A technology partner that still answers the phone."
            copy="Thunder Edge Technologies sits between infrastructure and the people who use it. We host websites, stand up cloud desktops, licence the software your teams already know, and keep the network under the office working."
          />
          <ul className="mt-8 space-y-3 text-sm text-ink">
            {[
              "Based at WeWork Embassy TechVillage, Bengaluru",
              "Microsoft, HPE, and Lenovo-aligned delivery",
              "Client portal for hosting, domains, and billing",
              "Separate admin so you can add pages without a developer",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-1.5 size-1.5 shrink-0 bg-blue-600" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ButtonLink href="/about" variant="ghost">
              Our story
            </ButtonLink>
          </div>
        </div>
        <div className="relative overflow-hidden bg-navy-900 p-8 text-white sm:p-10">
          <p className="eyebrow text-cyan-300">How we work</p>
          <p className="display mt-4 text-2xl font-semibold">
            Custom IT for companies that have outgrown ad-hoc vendors.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {processSteps.slice(0, 3).map((step) => (
              <div key={step.n}>
                <p className="text-cyan-300">{step.n}</p>
                <p className="mt-2 font-semibold">{step.title}</p>
                <p className="mt-2 text-sm leading-6 text-white/65">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function ServicesGrid() {
  return (
    <Section className="bg-paper">
      <Container>
        <SectionHeader
          eyebrow="What we offer"
          title="Complete IT solutions for your business"
          copy="From the public website to the switch in the comms room — purpose-built to reduce complexity and keep sales moving."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <article
                key={s.slug}
                className="border border-line bg-white p-8 shadow-[0_1px_0_rgba(15,32,51,0.04)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <Icon className="size-7 text-blue-600" />
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>
                <h3 className="display mt-6 text-2xl font-semibold text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{s.summary}</p>
                <ul className="mt-5 space-y-2 text-sm text-ink">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="text-blue-600">—</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href={s.href}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue-600"
                >
                  Learn more <ArrowRight className="size-4" />
                </Link>
              </article>
            );
          })}
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="border border-line bg-white p-8">
            <p className="eyebrow text-blue-600">Cloud products</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {cloudProducts.map((p) => (
                <div key={p.title}>
                  <h4 className="font-semibold text-navy-900">{p.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-muted">{p.copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-line bg-white p-8">
            <p className="eyebrow text-blue-600">Corporate IT</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {itProducts.map((p) => (
                <div key={p.title}>
                  <h4 className="font-semibold text-navy-900">{p.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-muted">{p.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function CloudBand() {
  return (
    <Section className="bg-navy-900 text-white">
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="eyebrow text-cyan-300">Client portal</p>
          <h2 className="display mt-3 text-3xl font-semibold sm:text-4xl">
            Hosting, domains, and invoices in one place.
          </h2>
          <p className="mt-4 max-w-xl text-white/70">
            Existing customers can register domains, manage web hosting, cloud
            storage, DaaS, dedicated servers, and Microsoft or Adobe licences
            from the Thunder Edge portal.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="https://cloud.thunderedgetechnologies.com/">
            Open client portal
          </ButtonLink>
          <ButtonLink href="/enquiry" variant="secondary">
            Become a customer
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}

function BrandsBand() {
  return (
    <Section>
      <Container>
        <SectionHeader
          eyebrow="House brands"
          title="More than infrastructure."
          copy="Thunder Edge also builds consumer and studio brands. ELVIXAA is live. A 3D-printing house is next."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Link
            href={brands[0].href}
            className="group relative overflow-hidden bg-[#1a140c] p-10 text-[#f7f1e6]"
          >
            <p className="eyebrow text-gold-400">{brands[0].kicker}</p>
            <h3 className="mt-4 font-[family-name:var(--font-luxury)] text-5xl">
              ELVIXAA
            </h3>
            <p className="mt-2 text-sm tracking-[0.35em] uppercase text-gold-400">
              Premium fashion jewels
            </p>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#f7f1e6]/75">
              {brands[0].copy}
            </p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm text-gold-400">
              {brands[0].cta} <ArrowRight className="size-4" />
            </span>
          </Link>
          <Link
            href={brands[1].href}
            className="group border border-line bg-paper p-10"
          >
            <p className="eyebrow text-blue-600">{brands[1].kicker}</p>
            <h3 className="display mt-4 text-3xl font-semibold text-navy-900">
              3D printing studio
            </h3>
            <p className="mt-6 max-w-md text-sm leading-7 text-muted">
              {brands[1].copy}
            </p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
              {brands[1].cta} <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </Container>
    </Section>
  );
}

function Process() {
  return (
    <Section className="bg-paper">
      <Container>
        <SectionHeader
          eyebrow="Engagement"
          title="A process that respects how businesses actually buy IT."
        />
        <div className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <div key={step.n} className="bg-white p-8">
              <p className="font-mono text-sm text-blue-600">{step.n}</p>
              <h3 className="display mt-4 text-2xl font-semibold text-navy-900">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">{step.copy}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Partners() {
  return (
    <Section className="bg-navy-950 py-16">
      <Container>
        <p className="eyebrow text-center text-white/40">
          Platforms and partners we work with
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {partners.map((p) => (
            <Image
              key={p.name}
              src={p.src}
              alt={p.name}
              width={167}
              height={71}
              className="h-8 w-auto opacity-90 sm:h-10"
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function ContactBand() {
  return (
    <Section id="contact">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader
            eyebrow="Enquiries & sales"
            title="Need an IT solution for your business?"
            copy="Tell us what you host, what you sell, or what is breaking. We reply within one business day with a clear next step — not a generic brochure."
          />
          <div className="mt-8 space-y-3 text-sm text-muted">
            <p>Prefer a page instead? Use the full enquiry form.</p>
            <ButtonLink href="/enquiry" variant="ghost">
              Open enquiry form
            </ButtonLink>
          </div>
        </div>
        <div className="border border-line bg-paper p-6 sm:p-8">
          <EnquiryForm compact />
        </div>
      </Container>
    </Section>
  );
}
