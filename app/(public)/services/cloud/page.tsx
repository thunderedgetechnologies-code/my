import { cloudProducts, services } from "@/lib/content";
import { ServiceLayout, pageMeta } from "@/components/layout/page-hero";

const service = services[2];

export const metadata = pageMeta(
  "Cloud Services",
  "Cloud VPS, storage, Desktop as a Service, and dedicated servers from Thunder Edge Technologies.",
);

export default function CloudPage() {
  return (
    <ServiceLayout
      eyebrow={service.eyebrow}
      title={service.title}
      copy="VPS, storage, and Windows desktops in the cloud — sized to how your people actually work, not a hyperscale catalogue."
      points={service.points}
    >
      <p className="text-base leading-7 text-muted">
        Cloud at Thunder Edge is a set of products you can buy and operate:
        virtual servers for applications, central storage for files, Desktop as
        a Service for remote or contractor staff, and dedicated machines when
        you need the whole box.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {cloudProducts.map((p) => (
          <div key={p.title} className="border border-line p-5">
            <h3 className="font-semibold text-navy-900">{p.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{p.copy}</p>
          </div>
        ))}
      </div>
    </ServiceLayout>
  );
}
