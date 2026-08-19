# 7. Component architecture

## Principles

1. **Pages compose sections. Sections compose primitives. Primitives wrap shadcn.**
2. **No copy in components** — components receive typed props from `content/`.
3. **No section imports another section.** Shared UI goes down to primitives or layout.
4. **One visual language for diagrams.** `diagrams/*` is the only place SVG topology is drawn.
5. **Client components only where interaction requires it** (header scroll state, mega menu, diagram hover, form). Hero headline stays in a Server Component wrapper.

```text
app/page.tsx (Server)
  └── home sections
        └── layout + primitives (mostly Server)
              └── components/ui (shadcn)
              └── diagrams/* (Client if interactive)
              └── forms/* (Client)
```

## Layer 0 — shadcn/ui

Install only what the system needs in v1:

`button` · `input` · `textarea` · `label` · `select` · `checkbox` · `sheet` · `navigation-menu` · `separator` · `dialog` · `sonner` (form toasts) · `slot`

Restyle via Edge System tokens. Do not introduce a second button language.

## Layer 1 — layout

| Component | Type | Responsibility |
|-----------|------|----------------|
| `SiteHeader` | Client | Scroll appearance, mega menu, mobile sheet, CTA |
| `MegaMenu` | Client | Three-column services IA, keyboard |
| `MobileNav` | Client | Full-screen navy sheet |
| `SiteFooter` | Server | Columns, legal, address |
| `Container` | Server | Max-width + gutters |
| `Section` | Server | Vertical rhythm + `tone` |
| `SkipLink` | Server | A11y |

`SiteHeader` data: `content/site.ts` (`nav`, `cta`).

## Layer 2 — primitives

| Component | Props (conceptual) | Used by |
|-----------|--------------------|---------|
| `SectionHeader` | overline, title, lead, align | Most sections |
| `CardSurface` | asChild, interactive | Solutions, why, inner pages |
| `CardChapter` | media, kicker, title, body, href | Case studies, service chapters |
| `CardMetric` | value, suffix, label | Trust bar, about |
| `Checklist` | items[] | Managed IT, service pages |
| `Split` | reverse?: boolean | Chapters 5–7 and inner pages |
| `Button` | shadcn variants mapped in UI | Everywhere |
| `WhatsAppDock` | phone, label | Root layout, optional |

## Layer 3 — diagrams

| Component | Server/Client | Notes |
|-----------|---------------|-------|
| `TopologyFragment` | Server preferred | Decorative hero SVG, no interaction |
| `TopologyCanvas` | Client | Nodes, focus, captions, reduced-motion |
| `StackDiagram` | Server | Cloud chapter static SVG |

`TopologyCanvas` API:

```ts
type TopologyNode = {
  id: string
  label: string
  caption: string
  cx: number
  cy: number
}

type TopologyCanvasProps = {
  nodes: TopologyNode[]
  edges: [string, string][]
}
```

Captions live in `content/pages/home.ts`, not inside the SVG file.

## Layer 4 — homepage sections

Each file in `components/home/*` is a thin section:

- Imports `Section` / primitives
- Reads a typed slice from `content/pages/home.ts`
- Does not fetch
- Does not know about other sections

`app/page.tsx`:

```tsx
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <SolutionsIndex />
      <InfrastructureMap />
      <ManagedITChapter />
      <CloudChapter />
      <SecurityChapter />
      <WhyThunderEdge />
      <IndustriesRail />
      <ProcessTimeline />
      <CaseStudiesPreview />
      <PartnersRow />
      <FinalCta />
    </>
  )
}
```

Header and footer belong in `app/layout.tsx`, not the page.

## Layer 5 — forms

`ContactForm` (Client):

- Fields: full name, email, company, phone, service interest, message
- Zod schema in `lib/validations/contact.ts`
- Service interest enum aligned to sitemap groups
- Submit: Server Action `app/contact/actions.ts` (email or queue — **provider TBD in approval**)
- UI: shadcn inputs, `primary` submit, sonner on success
- Character counter 500 on message (existing business rule)

No third-party form builder.

## Data flow

```text
content/*.ts  →  page / section  →  primitives
                     ↓
              server actions (forms only)
```

No CMS in v1. When they want to edit copy later, `content/` can be swapped for a headless CMS without changing component APIs if props stay typed.

## Inner page templates (reuse)

Do not design a new layout per service page.

| Template | Pages |
|----------|-------|
| `ServiceTemplate` | All `/services/*` | Hero (h1 + lead + CTA) + Split capabilities + related services + FinalCta |
| `IndexTemplate` | `/services`, `/industries`, `/work` | Header + card grid from content arrays |
| `StoryTemplate` | `/work/[slug]`, `/about` | Editorial width, metrics strip |
| `ContactTemplate` | `/contact` | Split: form / office details |

`ServiceTemplate` is the highest-leverage component after the homepage.

## State

Almost none.

| State | Where |
|-------|--------|
| Header scrolled | `useScrolled` |
| Mega open | local `useState` |
| Mobile nav open | local `useState` |
| Topology active node | local `useState` |
| Form | react-hook-form |

No global store. No context except possible `MotionConfig` for reduced motion.

## Testing (after implementation)

- Unit: Zod schema, nav data completeness
- Component: ContactForm validation states
- E2E (Playwright): home LCP path, mega menu keyboard, contact submit happy path
- A11y: axe on home, services index, contact

Not in the approval-blocking path; listed so the architecture includes quality gates.
