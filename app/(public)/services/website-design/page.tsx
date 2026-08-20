import { services } from "@/lib/content";
import { ServiceLayout, pageMeta } from "@/components/layout/page-hero";

const service = services[1];

export const metadata = pageMeta(
  "Website Design",
  "Corporate website design and enquiry-led digital experiences from Thunder Edge Technologies.",
);

export default function DesignPage() {
  return (
    <ServiceLayout
      eyebrow={service.eyebrow}
      title={service.title}
      copy="A corporate site should produce conversations. We design for that — structure, copy hierarchy, and forms that reach a human on our side."
      points={service.points}
    >
      <p className="text-base leading-7 text-muted">
        We plan and build websites for professional services, product companies,
        and house brands such as ELVIXAA. The work includes information
        architecture, visual system, and the enquiry paths that feed sales —
        not a gallery of unused animations.
      </p>
      <p className="mt-4 text-base leading-7 text-muted">
        After launch, pages can be added from the Thunder Edge admin rather than
        a developer queue. That is how this site itself is operated.
      </p>
    </ServiceLayout>
  );
}
