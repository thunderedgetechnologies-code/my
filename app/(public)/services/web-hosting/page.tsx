import { services } from "@/lib/content";
import { ServiceLayout, pageMeta } from "@/components/layout/page-hero";

const service = services[0];

export const metadata = pageMeta(
  "Web Hosting",
  "Reliable web hosting, domains, cPanel and Plesk from Thunder Edge Technologies in Bengaluru.",
);

export default function HostingPage() {
  return (
    <ServiceLayout
      eyebrow={service.eyebrow}
      title={service.title}
      copy="Sites should be fast, certificate-valid, and boring in the best way. We host them, back them up, and give you a portal to manage domains without emailing a ticket for every DNS change."
      points={service.points}
    >
      <p className="text-base leading-7 text-muted">
        Thunder Edge hosting covers shared plans for brochure sites, reseller
        space for agencies, and dedicated servers when traffic or isolation
        demands it. Domains can be registered or transferred in the client
        portal. Control panels are the ones operators already know: cPanel and
        Plesk.
      </p>
      <p className="mt-4 text-base leading-7 text-muted">
        If you already have a site on another provider, we migrate DNS, mail,
        and files against a written cutover window — not a Friday-night surprise.
      </p>
    </ServiceLayout>
  );
}
