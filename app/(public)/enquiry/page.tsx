import { PageHero, pageMeta } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/layout/container";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { getSettings } from "@/lib/store";
import { telHref } from "@/lib/content";

export const metadata = pageMeta(
  "Request a consultation",
  "Enquire with Thunder Edge Technologies for hosting, cloud, corporate IT, website design, ELVIXAA, or the upcoming 3D print studio.",
);

export default function EnquiryPage() {
  const settings = getSettings();
  return (
    <>
      <PageHero
        eyebrow="Sales"
        title="Request a consultation or a commercial quote."
        copy="Tell us the outcome you need — a site that converts, a network that holds, licences that renew, or a viewing at ELVIXAA. We come back with options, not a pitch deck."
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="display text-2xl font-semibold text-navy-900">
              What to include
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-muted">
              <li>— Current hosting or office setup, if any</li>
              <li>— Number of users or sites</li>
              <li>— A timeline (this month / this quarter / exploring)</li>
              <li>— Budget range, if you have one</li>
            </ul>
            {settings.phone ? (
              <p className="mt-8 text-sm text-ink">
                Prefer a call?{" "}
                <a
                  href={telHref(settings.phone)}
                  className="font-semibold text-blue-600"
                >
                  {settings.phone}
                </a>
              </p>
            ) : null}
          </div>
          <div className="border border-line bg-paper p-6 sm:p-8">
            <EnquiryForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
