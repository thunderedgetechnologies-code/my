import { PageHero, pageMeta } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/layout/container";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export const metadata = pageMeta(
  "3D Printing — upcoming",
  "Thunder Edge Technologies is launching a dedicated 3D printing brand. Join the waitlist.",
);

export default function PrintPage() {
  return (
    <>
      <PageHero
        eyebrow="Upcoming brand"
        title="A 3D printing house is in the works."
        copy="Prototypes, short-run parts, and designed objects — under a new Thunder Edge brand. We are not taking production jobs yet. We are taking names."
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display text-3xl font-semibold text-navy-900">
              Why a separate brand
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Printing is a studio craft, not a hosting SKU. It deserves its own
              name, visual system, and queue. Until that studio opens, this page
              is the official waitlist — so you hear from us first, not from a
              generic newsletter.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink">
              <li>— Additive prototypes for product teams</li>
              <li>— Short-run fixtures and housings</li>
              <li>— Designed objects, when the brand launches</li>
            </ul>
          </div>
          <div className="border border-line bg-paper p-6 sm:p-8">
            <p className="eyebrow text-blue-600">Waitlist</p>
            <h3 className="display mt-3 text-2xl font-semibold text-navy-900">
              Write when the studio opens
            </h3>
            <div className="mt-6">
              <EnquiryForm
                compact
                defaultType="3d-printing"
                defaultService="3D Printing (upcoming)"
              />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
