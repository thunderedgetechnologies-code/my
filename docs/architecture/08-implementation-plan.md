# 8. Implementation plan

Do not start this plan until the [approval checklist](./APPROVAL.md) is signed off.

This is an engineering sequence, not a calendar estimate. Each phase ends in a reviewable diff.

---

## Phase 0 — Confirm content (blocking)

Without this, the site will be structurally complete and commercially hollow.

- Confirm or strike the published statistics
- Confirm industry list
- Supply real case studies or approve omitting chapter 11
- Supply partner logo files (or approve typeset names)
- Email, phone, WhatsApp
- ISO certificate wording (which ISO?)
- Form destination (email, CRM, webhook)
- Which hosting/VPS/DaaS prices are current

Engineering can scaffold in parallel with Phase 0 only through Phase 1 (tokens + shell). Copy-dependent sections wait.

---

## Phase 1 — Foundation

1. Create Next.js (App Router) + TypeScript + Tailwind + ESLint + App directory
2. Install and configure shadcn/ui
3. Add Manrope + IBM Plex Mono via `next/font`
4. Encode Edge System tokens in CSS variables + Tailwind theme
5. Map shadcn `button`, `input`, `textarea`, `label`, `select` to tokens
6. Build `Container`, `Section`, `SectionHeader`, card primitives
7. `lib/motion.ts` with reduced-motion
8. `content/site.ts` with nav, address, CTAs
9. `SiteHeader` / `SiteFooter` / `MobileNav` / `MegaMenu`
10. `app/layout.tsx` metadata, skip link, fonts
11. Legacy redirects in `next.config.ts`

**Exit:** `/` renders a blank-but-on-system page: header, empty main, footer. Visual QA of tokens against the design system.

---

## Phase 2 — Homepage, top to bottom

Build in the numbered architecture order. Do not jump to the CTA before the hero is right.

1. Hero + `TopologyFragment` (static, LCP-safe)
2. Trust bar (hide unverified metrics)
3. Solutions index
4. `TopologyCanvas` (interactive, a11y)
5. Managed IT chapter
6. Cloud chapter + `StackDiagram`
7. Security chapter
8. Why Thunder Edge
9. Industries rail
10. Process timeline
11. Case studies preview (or omit)
12. Partners row
13. Final CTA
14. Footer complete (if not already)

**Exit:** homepage matches the 14-chapter spec on desktop and mobile. Lighthouse performance pass on home. `prefers-reduced-motion` verified.

---

## Phase 3 — Templates and remaining routes

1. `ServiceTemplate` + all service pages from `content/services.ts`
2. `/services` index
3. `/about`, `/process`, `/partners`
4. `/industries` + `[slug]`
5. `/work` + `[slug]` (or a single honest empty state)
6. `/contact` + `ContactForm` + server action
7. `/privacy`, `/terms`
8. `sitemap.ts`, `robots.ts`, JSON-LD, OG defaults
9. `not-found.tsx` in Edge System language

**Exit:** every sitemap URL returns 200 with unique title. Legacy URLs redirect.

---

## Phase 4 — Conversion and production hardening

1. Form delivery wired to the approved provider
2. WhatsApp dock if number approved
3. Favicon, apple-touch, OG per key pages
4. Analytics (only if a tool is named — do not add a tracker unasked)
5. Playwright smoke: home, mega menu, contact
6. axe scan
7. Redirect QA
8. README with `dev` / `build` / `start`

**Exit:** production build, no placeholder copy, no unused template language, no fabricated testimonials.

---

## Engineering rules during build

- No hex codes outside the token file
- No new colour
- No cyan fills on buttons
- No stock illustration packs
- No carousel of fake clients
- Prefer Server Components
- Keep homepage `page.tsx` as composition only
- Commit in phase-sized chunks, not one giant dump

## Explicitly not in v1

- CMS
- Blog
- Customer login
- Live chat widget beyond WhatsApp
- Pricing calculators
- Multi-language
- 3D / WebGL heroes
- Copying any layout from the Readdy preview
