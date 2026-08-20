import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/layout/container";
import { services, brands, formatAddress, telHref } from "@/lib/content";
import type { getSettings } from "@/lib/store";
import type { CmsPage } from "@/lib/store";

type Settings = ReturnType<typeof getSettings>;

export function SiteFooter({
  settings,
  extraPages,
}: {
  settings: Settings;
  extraPages: CmsPage[];
}) {
  return (
    <footer className="bg-navy-950 text-white">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo invert />
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/65">
            {settings.tagline} Hosting, design, cloud, and corporate IT from
            Bengaluru — plus house brands for jewellery and, soon, 3D printing.
          </p>
        </div>
        <div>
          <p className="eyebrow text-white/45">Services</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={s.href} className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/enquiry" className="hover:text-white">
                Get a quote
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-white/45">Company</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            <li>
              <Link href="/about" className="hover:text-white">
                Who we are
              </Link>
            </li>
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={b.href} className="hover:text-white">
                  {b.name}
                </Link>
              </li>
            ))}
            {extraPages.map((p) => (
              <li key={p.id}>
                <Link href={`/p/${p.slug}`} className="hover:text-white">
                  {p.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/admin/login" className="hover:text-white">
                Website admin
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-white/45">Visit</p>
          <p className="mt-4 text-sm leading-6 text-white/75">
            {formatAddress(settings)}
          </p>
          {settings.email ? (
            <a
              href={`mailto:${settings.email}`}
              className="mt-3 block text-sm text-cyan-300 hover:text-white"
            >
              {settings.email}
            </a>
          ) : null}
          {settings.phone ? (
            <a
              href={telHref(settings.phone)}
              className="mt-2 block text-sm text-white/80 hover:text-white"
            >
              {settings.phone}
            </a>
          ) : null}
          <p className="mt-4 text-xs leading-5 text-white/45">
            {settings.hours}
            <br />
            {settings.hoursNote}
          </p>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Thunder Edge Technologies</p>
          <p>ELVIXAA · Cloud &amp; IT · Upcoming 3D print studio</p>
        </Container>
      </div>
    </footer>
  );
}
