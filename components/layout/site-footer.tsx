import { BrandLockup } from "@/components/layout/brand-mark"
import { contact, footerNav, formatAddress, site } from "@/content/site"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-navy-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <BrandLockup invert />
          <p className="max-w-md text-sm leading-relaxed text-white/55">
            {site.tagline}
          </p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <FooterColumn title="Company" links={footerNav.company} />
          <FooterColumn title="Infrastructure" links={footerNav.infrastructure} />
          <FooterColumn title="Platforms" links={footerNav.platforms} />
          <FooterColumn title="Digital" links={footerNav.digital} />
        </div>

        <div className="mt-14 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-white/40 uppercase">
              Office
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
              {formatAddress()}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-white/40 uppercase">
              Hours
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              {contact.hours.days}
              <br />
              {contact.hours.time}
              <br />
              {contact.hours.note}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-white/40 uppercase">
              Direct
            </p>
            <div className="mt-3 space-y-1 text-sm text-white/70">
              {contact.email ? (
                <p>
                  <a href={`mailto:${contact.email}`} className="hover:text-white">
                    {contact.email}
                  </a>
                </p>
              ) : (
                <p>Use the consultation form for written enquiries.</p>
              )}
              {contact.phone ? (
                <p>
                  <a href={`tel:${contact.phone}`} className="hover:text-white">
                    {contact.phone}
                  </a>
                </p>
              ) : null}
              {contact.whatsapp ? (
                <p>
                  <a
                    href={`https://wa.me/${contact.whatsapp}`}
                    className="hover:text-white"
                  >
                    WhatsApp
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:justify-between">
          <p>
            © {year} {site.name}
          </p>
          <p>Privacy and terms pages will follow with the rest of the site.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: readonly { label: string; href: string }[]
}) {
  return (
    <div>
      <p className="font-mono text-[11px] tracking-[0.12em] text-white/40 uppercase">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} className="text-sm text-white/70 hover:text-white">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
