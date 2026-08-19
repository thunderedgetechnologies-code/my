# 6. Recommended folder structure

Greenfield Next.js App Router project at the repository root. The current repo only contains a stub README; this structure is what implementation will create after approval.

```text
/
├── app/
│   ├── layout.tsx                 # fonts, metadata, SiteHeader/SiteFooter shell
│   ├── page.tsx                   # homepage composition only
│   ├── globals.css                # Tailwind + Edge System CSS variables
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── not-found.tsx
│   ├── (marketing)/
│   │   ├── about/page.tsx
│   │   ├── process/page.tsx
│   │   ├── partners/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy/page.tsx
│   │   └── terms/page.tsx
│   ├── services/
│   │   ├── page.tsx
│   │   ├── managed-it/page.tsx
│   │   ├── cloud/
│   │   │   ├── page.tsx
│   │   │   ├── microsoft-365-azure/page.tsx
│   │   │   ├── vps/page.tsx
│   │   │   ├── storage/page.tsx
│   │   │   └── desktop/page.tsx
│   │   ├── cybersecurity/page.tsx
│   │   ├── networking/page.tsx
│   │   ├── hosting/page.tsx
│   │   └── web-and-applications/page.tsx
│   ├── industries/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   └── work/
│       ├── page.tsx
│       └── [slug]/page.tsx
│
├── components/
│   ├── ui/                        # shadcn primitives (button, input, …)
│   ├── layout/
│   │   ├── site-header.tsx
│   │   ├── site-footer.tsx
│   │   ├── mobile-nav.tsx
│   │   ├── mega-menu.tsx
│   │   ├── container.tsx
│   │   └── section.tsx
│   ├── primitives/
│   │   ├── section-header.tsx
│   │   ├── card-surface.tsx
│   │   ├── card-chapter.tsx
│   │   ├── card-metric.tsx
│   │   ├── checklist.tsx
│   │   └── split.tsx
│   ├── diagrams/
│   │   ├── topology-canvas.tsx
│   │   ├── topology-fragment.tsx
│   │   └── stack-diagram.tsx
│   ├── forms/
│   │   └── contact-form.tsx
│   └── home/                      # homepage sections, one file each
│       ├── hero.tsx
│       ├── trust-bar.tsx
│       ├── solutions-index.tsx
│       ├── infrastructure-map.tsx
│       ├── managed-it-chapter.tsx
│       ├── cloud-chapter.tsx
│       ├── security-chapter.tsx
│       ├── why-thunder-edge.tsx
│       ├── industries-rail.tsx
│       ├── process-timeline.tsx
│       ├── case-studies-preview.tsx
│       ├── partners-row.tsx
│       └── final-cta.tsx
│
├── content/                       # typed source of truth — no copy in JSX
│   ├── site.ts                    # name, tagline, address, hours, nav
│   ├── services.ts
│   ├── industries.ts
│   ├── process.ts
│   ├── partners.ts
│   ├── case-studies.ts            # empty array until real work is supplied
│   ├── pages/
│   │   └── home.ts
│   └── legal/
│       ├── privacy.md
│       └── terms.md
│
├── lib/
│   ├── utils.ts                   # cn()
│   ├── motion.ts                  # shared variants + reduced-motion helper
│   ├── seo.ts
│   └── validations/
│       └── contact.ts             # zod schema
│
├── hooks/
│   ├── use-media-query.ts
│   └── use-scrolled.ts
│
├── public/
│   ├── brand/
│   │   ├── mark.svg
│   │   └── wordmark.svg
│   ├── partners/                  # official artwork only
│   └── og/
│       └── default.png
│
├── styles/                        # only if globals.css needs splitting
│
├── docs/
│   └── architecture/              # this specification
│
├── components.json                # shadcn config
├── tailwind.config.ts             # Edge System tokens
├── next.config.ts                 # trailingSlash off; legacy redirects
├── tsconfig.json
├── package.json
└── README.md
```

## Conventions

- Files: `kebab-case.tsx`
- Components: `PascalCase` exports
- Homepage `app/page.tsx` only composes `<Hero />`, `<TrustBar />`, … — no inline section markup
- Copy lives in `content/*`, imported by components. Changing a headline should not require editing layout
- shadcn stays in `components/ui`; never fork those files into `layout/`
- Diagrams are React + SVG, not images, so they can highlight and stay accessible
- No `app/components` — all UI under `/components`

## Token mapping

Edge System tokens (see design system) become:

- CSS variables on `:root` in `globals.css`
- Tailwind aliases in `@theme` / `tailwind.config.ts` (`bg-navy-900`, `text-signal`, `radius-md`, `shadow-sm`)
- Motion tokens in `lib/motion.ts`

Do not scatter hex values in components after tokens exist.
