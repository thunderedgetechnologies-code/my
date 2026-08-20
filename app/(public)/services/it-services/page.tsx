import { itProducts, services } from "@/lib/content";
import { ServiceLayout, pageMeta } from "@/components/layout/page-hero";

const service = services[3];

export const metadata = pageMeta(
  "Corporate IT Services",
  "Networking, switches, software licensing, endpoints, and managed IT from Thunder Edge Technologies.",
);

export default function ItPage() {
  return (
    <ServiceLayout
      eyebrow={service.eyebrow}
      title={service.title}
      copy="The unglamorous layer: switching, Wi-Fi, Microsoft and Adobe licences, and desktops that are ready before the new hire walks in."
      points={service.points}
    >
      <p className="text-base leading-7 text-muted">
        Corporate IT here means the physical and licensed estate — not a
        helpdesk theatre. We specify networks and switches, procure software
        licences, image endpoints, and stay on for monitoring when you want a
        managed relationship.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {itProducts.map((p) => (
          <div key={p.title} className="border border-line p-5">
            <h3 className="font-semibold text-navy-900">{p.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{p.copy}</p>
          </div>
        ))}
      </div>
    </ServiceLayout>
  );
}
