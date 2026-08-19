# 3. Design system — Edge System

All values below are the source of truth for implementation. Tailwind theme tokens and CSS variables will map 1:1 to these names.

---

## 3.1 Colour

### Core palette

| Token | Hex | RGB | Role |
|-------|-----|-----|------|
| `navy-950` | `#070B14` | 7, 11, 20 | Hero / footer deepest field |
| `navy-900` | `#0B1220` | 11, 18, 32 | Primary dark surface |
| `navy-800` | `#121A2C` | 18, 26, 44 | Elevated dark panels, mega menu inverse |
| `navy-700` | `#1C2740` | 28, 39, 64 | Dark borders, diagram idle strokes |
| `charcoal-900` | `#14171F` | 20, 23, 31 | Primary body text on light |
| `charcoal-700` | `#3A4150` | 58, 65, 80 | Secondary text |
| `charcoal-500` | `#6B7385` | 107, 115, 133 | Meta, captions, placeholders |
| `neutral-50` | `#F5F7FA` | 245, 247, 250 | Page background, alternating bands |
| `neutral-100` | `#EBEEF3` | 235, 238, 243 | Hairline tracks, input fills |
| `neutral-200` | `#D7DCE5` | 215, 220, 229 | Borders |
| `white` | `#FFFFFF` | 255, 255, 255 | Cards, nav (scrolled), forms |
| `signal` | `#1AA7C2` | 26, 167, 194 | Accent. Use sparingly. |
| `signal-strong` | `#0E8AA3` | 14, 138, 163 | Accent hover / visited-adjacent |
| `signal-soft` | `#E6F6F9` | 230, 246, 249 | Focus wash, selected chip (tiny areas only) |

`signal` is cyan-leaning electric blue — visible on navy and restrained on white. It is not a fill colour for large surfaces.

### Semantic (functional only)

| Token | Hex | Use |
|-------|-----|-----|
| `success` | `#1F7A4D` | SLA / uptime positive |
| `warning` | `#B45309` | Form caution |
| `danger` | `#B42318` | Errors, destructive |
| `info` | `#1AA7C2` | Same as signal; do not introduce a second blue |

### Contrast rules

- Body text on white: `charcoal-900` only (not navy — navy is for surfaces and display type on dark)
- Display type on navy: `white`
- Secondary on navy: `rgba(255,255,255,0.64)`
- Hairlines on navy: `rgba(255,255,255,0.10)`
- Never set body copy in `signal`
- Never set a button fill to `signal` except the rare tertiary “text + signal underline” treatment

### Dark / light pairing

The site is **light-first** with **dark chapters**. It is not a dark-mode product UI in v1. No `next-themes` toggle unless requested later.

---

## 3.2 Typography

**Primary typeface: Manrope** (headings and body), loaded via `next/font/google` with `display: 'swap'`.

**Secondary typeface: IBM Plex Mono** — used only for:

- Diagram node labels
- Metric units (`99.9%`, `24/7`, `ISO`)
- Section indices (`01` / `02`)
- Form helper codes
- Code-like infrastructure labels (`M365`, `Azure`, `SOC`)

This is the one justified exception to “Manrope everywhere”: a mono face makes the technical system feel instrumented rather than editorial-only. It must never be used for paragraphs.

### Scale (desktop)

| Token | Size | Line-height | Weight | Tracking | Use |
|-------|------|-------------|--------|----------|-----|
| `display` | 64 / 72px | 1.05 | 700 | -0.03em | Hero headline only |
| `h1` | 48px | 1.12 | 700 | -0.025em | Page titles |
| `h2` | 36px | 1.18 | 650 | -0.02em | Section titles |
| `h3` | 24px | 1.25 | 600 | -0.01em | Card / chapter titles |
| `h4` | 18px | 1.35 | 600 | 0 | Subheads |
| `body-lg` | 18px | 1.65 | 400 | 0 | Lead paragraphs |
| `body` | 16px | 1.65 | 400 | 0 | Default |
| `body-sm` | 14px | 1.55 | 400 | 0 | Captions, nav, footer |
| `label` | 12px | 1.3 | 600 | 0.12em | Overlines, all-caps section labels |
| `mono` | 12–13px | 1.4 | 500 | 0.04em | Indices, metrics, diagram labels |

Mobile: `display` steps down to 36–40px; `h1` to 32px; `h2` to 28px. Do not shrink body below 16px.

### Typographic rules

- Section overlines: `label` + `charcoal-500` on light, 64% white on dark, optional 16px `signal` rule to the left
- Maximum line length for body: 38rem
- Hero headline: 2–3 lines, not 5
- No italics for emphasis in UI; use weight or a signal underline

---

## 3.3 Spacing

Base unit: **4px**. Layout uses an **8px** rhythm.

| Token | Value | Typical use |
|-------|-------|-------------|
| `space-1` | 4px | Icon gaps, hairline offsets |
| `space-2` | 8px | Inline clusters |
| `space-3` | 12px | Compact stacks |
| `space-4` | 16px | Default inner padding (mobile) |
| `space-5` | 24px | Card padding (compact) |
| `space-6` | 32px | Card padding (default) |
| `space-8` | 48px | Group gaps |
| `space-10` | 64px | Section inner stack |
| `space-12` | 80px | Section vertical padding (tablet) |
| `space-16` | 112px | Section vertical padding (desktop) |
| `space-20` | 144px | Hero extra air |

Section padding default: `80px` mobile / `112px` desktop (`py-20` / `py-28`).  
Hero may use `min-h-[calc(100svh-4.5rem)]` rather than extra padding.

Content column: `max-w-7xl` (80rem) + `px-6` (24px) mobile, `px-8` desktop.

---

## 3.4 Border radius

Premium enterprise UIs on this quality bar are **slightly squared**. Avoid pill-everything.

| Token | Value | Use |
|-------|-------|-----|
| `radius-none` | 0 | Hero rules, dividers |
| `radius-sm` | 4px | Inputs, chips, diagram nodes |
| `radius-md` | 8px | Buttons, small cards |
| `radius-lg` | 12px | Large cards, dialogs, mega menu |
| `radius-xl` | 16px | Feature chapters, diagram canvas |
| `radius-full` | 9999px | Avatars only — not buttons |

Primary buttons: `radius-md` (8px), not pills.

---

## 3.5 Shadows

Most surfaces use **border, not shadow**. Shadow is a hover or overlay tool.

| Token | Value | Use |
|-------|-------|-----|
| `shadow-none` | none | Default cards |
| `shadow-hair` | `0 1px 0 rgba(11,18,32,0.06)` | Resting card (optional) |
| `shadow-sm` | `0 8px 24px rgba(11,18,32,0.06)` | Hover lift |
| `shadow-md` | `0 16px 40px rgba(11,18,32,0.10)` | Dropdowns, mega menu |
| `shadow-lg` | `0 24px 64px rgba(11,18,32,0.18)` | Modals |
| `shadow-dark` | `0 16px 48px rgba(0,0,0,0.35)` | Diagram on navy |

No coloured (cyan) shadows. No inner glow.

---

## 3.6 Buttons

Built on shadcn `Button` with Edge System variants. Lucide icons: 16px, stroke 1.75, trailing on primary CTAs (`ArrowUpRight` or `ArrowRight`).

### Variants

**`primary`**  
Navy-900 fill, white text. Hover: navy-800. Active: navy-950. Focus: 2px `signal` ring, 2px offset.  
Used for the one commercial action in view (“Request a consultation”).

**`secondary`**  
Transparent, 1px `neutral-200` border, charcoal-900 text. Hover: `neutral-50` fill.  
Used for “View services”, “Read the case”.

**`ghost`**  
No border. Charcoal-700. Hover: charcoal-900 + signal underline.  
Used in nav and inline.

**`inverse`**  
White fill on dark sections, navy-900 text. Hover: 4% navy wash.

**`inverse-secondary`**  
1px white/20 border, white text, dark section.

There is **no cyan filled button**.

### Sizes

| Size | Height | Pad | Type |
|------|--------|-----|------|
| `sm` | 36px | 14px | 14px / 600 |
| `md` | 44px | 18px | 14px / 600 |
| `lg` | 52px | 22px | 16px / 600 |

Min tap target: 44px. Icon-only: 44×44.

### Rules

- One `primary` per section maximum
- Hero: `primary` + `inverse-secondary` (on dark) or `secondary` (on light)
- Loading: replace label with 16px spinner, keep width stable
- Disabled: 40% opacity, `not-allowed`

---

## 3.7 Cards

Three families. Do not invent a fourth without a reason.

**`CardSurface`** — default content card  
White, 1px `neutral-200`, `radius-lg`, padding `space-6`, no shadow at rest. Hover: `shadow-sm` + `translateY(-2px)`, border charcoal-900/10. Transition 200ms.

**`CardChapter`** — large editorial service block  
`radius-xl`, more padding (`space-8`), optional 56% image / 44% copy split. Used on Managed IT, Cloud, Cybersecurity homepage chapters.

**`CardMetric`** — proof number  
No border on three sides; 1px right hairline between items. Mono number, Manrope caption. Used in trust bar and Why Thunder Edge.

Icon treatment: Lucide 20px, charcoal-900, **no coloured circles**. Optional 1px square well 40×40, `radius-sm`, `neutral-50` fill.

---

## 3.8 Navigation

### Top bar

- Height: 72px desktop, 64px mobile
- Default over hero: transparent, white type, 1px white/10 bottom rule
- Scrolled (`> 12px`): `white`, charcoal type, `shadow-hair`
- Logo left; links centre-right; CTA far right
- Desktop links: Services (mega), Industries, Work, About, Contact
- CTA: `primary` “Request consultation”
- Mobile: logo + hamburger; full-screen navy sheet, large type, CTA pinned bottom

### Services mega menu

Not a flat dump of 12 links.

Three columns:

1. **Operate** — Managed IT, Networking
2. **Cloud** — Cloud overview, Microsoft 365 & Azure, VPS, Storage, DaaS, Hosting
3. **Protect & Build** — Cybersecurity, Web & applications

Footer of mega: “Talk to an engineer →”

### Active state

4px `signal` underline, 8px below the label. No background pill.

---

## 3.9 Form controls

shadcn `Input`, `Textarea`, `Select`, `Label`, `Checkbox` restyled.

| Property | Value |
|----------|-------|
| Height (input/select) | 48px |
| Radius | 8px (`radius-md`) |
| Resting border | `neutral-200` |
| Hover border | `neutral-200` + charcoal-500 |
| Focus | 1px `signal` border + 3px `signal-soft` ring |
| Error | `danger` border, 12px caption below |
| Label | 13px / 600 / charcoal-900, 6px above field |
| Required | asterisk in charcoal-500, not red until error |
| Textarea | min-height 140px, 500-character counter in mono |
| Select | same height as input; chevron Lucide `ChevronDown` |

Submit is always `primary` full-width on mobile, auto-width desktop.

Never use floating labels. Never use cyan placeholder text.

---

## 3.10 Section layouts

Shared wrappers, not one-off padding.

**`Container`** — `mx-auto w-full max-w-7xl px-6 lg:px-8`

**`Section`** — `py-20 lg:py-28` + optional `tone`: `light` | `mute` | `dark`

**`SectionHeader`** — optional overline + h2 + 1-line lead. Alignment: left (default). Max width 40rem. Never centre section headers on desktop except Final CTA.

**Layout recipes**

| Recipe | Structure |
|--------|-----------|
| `Split` | 12-col: 5 copy / 7 media, or reverse |
| `SplitEqual` | 6 / 6 |
| `Rail` | 3-col metric or 4-col logo |
| `Chapter` | Full-bleed dark or mute with inner Split |
| `Stack` | Header + 8px rule + children |
| `Canvas` | Full-bleed navy, diagram sits in `radius-xl` inset |

Horizontal rules between same-tone sections: 1px `neutral-100`, not extra colour bands.

---

## 3.11 Responsive breakpoints

Match Tailwind defaults. Design at these four:

| Name | Min width | Behaviour |
|------|-----------|-----------|
| `base` | 0 | Single column, 16px body, 24px gutters, nav sheet |
| `sm` | 640px | Slightly wider type; 2-col only where density is low |
| `md` | 768px | 2-col splits; trust bar 2×2 |
| `lg` | 1024px | Full nav, mega menu, 12-col grid, trust bar 4-up |
| `xl` | 1280px | Comfortable max-width; diagram at full complexity |
| `2xl` | 1536px | Same max-width (80rem). Do not stretch content further |

Rules:

- Infrastructure diagram: simplified 5-node version below `lg`; full topology at `lg+`
- Mega menu: `lg+` only
- Primary CTA always visible; never hide conversion behind “learn more” on mobile
- No hover-only information. Every hover state has a tap equivalent

---

## 3.12 Animation rules

Library: Framer Motion. Respect `prefers-reduced-motion: reduce` globally (variant = `hidden`/`show` opacity 1, y 0, duration 0).

### Timing

| Token | Duration | Easing | Use |
|-------|----------|--------|-----|
| `motion-fast` | 160ms | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Buttons, colour, underline |
| `motion-base` | 280ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Cards, nav background |
| `motion-enter` | 500ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Section reveal |
| `motion-path` | 900ms | `cubic-bezier(0.4, 0, 0.2, 1)` | SVG path draw |

### Allowed patterns

1. **Fade-up on enter** — `y: 16 → 0`, opacity 0→1, `once: true`, viewport `amount: 0.25`
2. **Stagger children** — 60ms between items, max 8 items
3. **Nav** — background/colour only, no slide
4. **Mega menu** — opacity + 8px y, 200ms
5. **Diagram** — pathLength 0→1 once; node delay after path
6. **Button** — colour/border only; no scale bounce
7. **Card hover** — 2px lift, 200ms, no rotation

### Forbidden

- Page-load loaders that block LCP
- Particle fields, cursor blobs, magnetic buttons
- Infinite bouncing icons
- Scroll-jacking
- Animating `blur()` on text
- Layout animations that shift LCP hero type

### Performance

- Hero must remain static HTML + CSS for LCP (`h1` not wait on JS)
- Framer Motion only on below-fold or non-LCP nodes, or `m` components lazy where practical
- Partner row: CSS animation paused when offscreen
- Target LCP < 2.5s, CLS < 0.1, INP < 200ms on a mid laptop 4G profile

---

## 3.13 Iconography

- Lucide only, `strokeWidth={1.75}`, size 16/20/24
- Optical alignment: pair 20px icons with 16px text
- No filled icon circles in brand colour
- Favicon and OG image: Edge mark on navy, not a Lucide bolt

---

## 3.14 Elevation / z-index

| Layer | z |
|-------|---|
| Base | 0 |
| Sticky section chrome | 10 |
| Header | 50 |
| Mega menu / dropdown | 60 |
| Mobile nav sheet | 70 |
| Modal | 80 |
| Toast | 90 |

---

## 3.15 Accessibility

- WCAG 2.2 AA
- Focus visible on all interactive elements (`signal` ring)
- Skip-to-content link
- Mega menu: hover + click + keyboard (`Escape` closes)
- Forms: associated labels, `aria-invalid`, live error region
- Diagram: text alternative list of nodes; not canvas-only
- Contrast: charcoal-900 on white; white on navy-900; signal on navy only as line/icon, not small text
