import { formatAddress, telHref, whatsappHref } from "@/lib/content";
import { getSettings } from "@/lib/store";
import { PageHero, pageMeta } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/layout/container";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { ButtonLink } from "@/components/ui/button";

export const metadata = pageMeta(
  "Contact",
  "Contact Thunder Edge Technologies in Bengaluru for hosting, cloud, IT, ELVIXAA, and new projects.",
);

export default function ContactPage() {
  const settings = getSettings();
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with the people who will do the work."
        copy="Office hours are listed below. Managed-service customers have 24/7 cover. For a scoped quote, use the enquiry form."
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-8">
            <div>
              <p className="eyebrow text-blue-600">Office</p>
              <p className="mt-3 text-sm leading-7 text-ink">
                {formatAddress(settings)}
              </p>
            </div>
            {settings.email ? (
              <div>
                <p className="eyebrow text-blue-600">Email</p>
                <a
                  href={`mailto:${settings.email}`}
                  className="mt-3 block text-sm text-blue-600"
                >
                  {settings.email}
                </a>
              </div>
            ) : null}
            {settings.phone ? (
              <div>
                <p className="eyebrow text-blue-600">Phone</p>
                <a href={telHref(settings.phone)} className="mt-3 block text-sm">
                  {settings.phone}
                </a>
              </div>
            ) : null}
            {settings.whatsapp ? (
              <div>
                <p className="eyebrow text-blue-600">WhatsApp</p>
                <a
                  href={whatsappHref(settings.whatsapp)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 block text-sm text-blue-600"
                >
                  Chat on WhatsApp
                </a>
              </div>
            ) : null}
            <div>
              <p className="eyebrow text-blue-600">Hours</p>
              <p className="mt-3 text-sm leading-6 text-muted">
                {settings.hours}
                <br />
                {settings.hoursNote}
              </p>
            </div>
            <div>
              <p className="eyebrow text-blue-600">Existing customers</p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Hosting, domains, and invoices live on the client portal.
              </p>
              <div className="mt-4">
                <ButtonLink
                  href={settings.portalUrl}
                  variant="ghost"
                >
                  Open client portal
                </ButtonLink>
              </div>
            </div>
          </div>
          <div className="border border-line bg-paper p-6 sm:p-8">
            <h2 className="display text-2xl font-semibold text-navy-900">
              Send a message
            </h2>
            <p className="mt-2 text-sm text-muted">
              We reply within one business day.
            </p>
            <div className="mt-6">
              <EnquiryForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
