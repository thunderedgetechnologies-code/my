# 5. Homepage architecture

Single long page. Fourteen chapters. The page should feel like a guided briefing, not a stack of equal-height marketing blocks.

Conversion spine: every major chapter offers a secondary path; the header and chapters 1, 8, and 13 carry the primary CTA.

---

## Global chrome

- `SiteHeader` (transparent over hero, solid after scroll)
- `SiteFooter` after chapter 14
- Optional `WhatsAppDock` — 44px, bottom-right, does not cover the primary CTA on mobile (lift above safe area). Use only if the WhatsApp number is confirmed.

---

## 1. Premium hero

**Tone:** `dark` (`navy-950`)  
**Layout:** 12-column. Copy occupies columns 1–7. Columns 8–12 hold a static architectural frame — a cropped topology fragment (the same visual language as chapter 4, not a different illustration system).

**Content (proposed, not placeholder lorem):**

- Overline: `BENGALURU · ENTERPRISE IT`
- Headline: `Technology infrastructure. Built for business.`
- Lead: `Thunder Edge designs, operates, and secures the systems your company runs on — networks, cloud, endpoints, and the operations layer behind them.`
- Primary CTA: `Request a consultation` → `/contact`
- Secondary CTA: `View capabilities` → `#solutions` (smooth scroll)
- Micro-row under CTAs (mono): `ISO certified` · `24/7 operations` · `Microsoft · HPE · Lenovo`

**Not in the hero:** contact form, six service chips, stock photo of a team, dual competing headlines.

**Motion:** headline is in first paint (no JS dependency). Topology fragment may fade after LCP. No video autoplay in v1.

**Success metric:** visitor understands category (IT infrastructure operator) in under five seconds.

---

## 2. Trust / credibility bar

**Tone:** `light`  
**Layout:** `Rail` — 4 metrics on `lg`, 2×2 on `md`, stacked pairs on mobile. Hairline separators. No icons.

**Content:** only confirmed figures. Proposed slots if verified:

| Mono figure | Caption |
|-------------|---------|
| `10+` | Years operating |
| `24/7` | Monitoring & support |
| `ISO` | Certified company |
| `98%` | Client retention |

If a figure is unverified, drop the cell rather than invent. A three-item bar is stronger than a four-item lie.

No logo slider here. Partners have their own chapter.

---

## 3. Complete IT solutions

**Tone:** `light`  
**id:** `solutions`  
**Layout:** `SectionHeader` left. Below: 2×3 editorial list (not icon-card grid). Each row is a `CardSurface` with number in mono (`01`), title, 18-word description, and ghost link.

**Six entries (from the real catalogue):**

1. Managed IT Services  
2. Cloud Solutions  
3. Cybersecurity  
4. Networking & Infrastructure  
5. Web Hosting & Cloud Platforms  
6. Digital Workplace (DaaS + Microsoft 365)

This is a **map of the catalogue**, not the deep sell. Deep sell is chapters 5–7.

Link targets: corresponding `/services/...` routes.

Avoid equal colourful icon tiles. Numbers + type are the hierarchy.

---

## 4. Connected IT infrastructure visualization

**Tone:** `dark`  
**Layout:** `Canvas`. Left (`lg`: 4 cols) sticky copy. Right (`lg`: 8 cols) interactive SVG topology.

**Copy:**

- Overline: `OPERATING MODEL`
- Title: `One environment. Clearly connected.`
- Lead: `Identity, network, cloud, and security are not separate products. They are one system. Thunder Edge designs and runs it as such.`

**Nodes (desktop):**

```text
                    [ Identity ]
                         |
[ Endpoints ]——[ Network ]——[ Cloud ]
                         |
                    [ Security ]
                         |
                   [ Operations ]
```

Edges: idle `navy-700`, active `signal`.

**Interaction:** hover/focus a node → path to Operations highlights, 2-line caption updates in the copy column. Keyboard: tab through nodes.

**Mobile:** vertical stack of six nodes with connecting rules; same captions in an accordion. Do not ship a tiny unreadable diagram.

This section is the brand signature. It must not look like the current site’s card grid.

---

## 5. Managed IT Services

**Tone:** `mute` (`neutral-50`)  
**Layout:** `Split` — copy left, capability list right.

**Copy direction:**

- Overline: `MANAGED IT`
- Title: `Operations that stay available.`
- Body: proactive monitoring, maintenance, certified engineers, 24/7 response — rewritten as an operating promise, not “we empower you.”
- Included (checklist, not icons): monitoring, patching, helpdesk, vendor management, reporting
- CTA: `secondary` → `/services/managed-it`

Right column: a quiet “day in operations” list (Detect → Diagnose → Restore → Report) using the process visual language at small scale.

---

## 6. Cloud Solutions

**Tone:** `light`  
**Layout:** `Split` reversed (media left, copy right) so the page does not rhythmically repeat.

**Copy direction:**

- Overline: `CLOUD`
- Title: `Infrastructure that can move.`
- Body: Azure, Microsoft 365, VPS, storage, cloud desktops — framed as a practice, not five product tiles.
- Four compact links (not competing cards): Microsoft 365 & Azure · VPS · Storage · Desktop
- CTA: `secondary` → `/services/cloud`

Media: a restrained “stack” diagram (on-prem / hybrid / cloud) using the same SVG stroke language. No vendor screenshot collages.

---

## 7. Cybersecurity

**Tone:** `mute`  
**Layout:** `Split` — copy left; on the right a 2×2 capability set: Endpoint · Email & web · Detection & response · Compliance reporting.

**Copy direction:**

- Overline: `SECURITY`
- Title: `The perimeter, operated.`
- Body: endpoint protection, behavioural analysis, SOC-oriented monitoring, incident response — as an operated control set, not a product SKU page.
- CTA: `secondary` → `/services/cybersecurity`

Do not use padlock illustrations. Do not use red “alert” aesthetics. Security should feel controlled, not alarming.

---

## 8. Why Thunder Edge

**Tone:** `light`  
**Layout:** `SectionHeader` + 3 columns + one proof strip.

**Three reasons (from real claims, rewritten):**

1. **Certified operators** — Microsoft, HPE, Lenovo, and major cloud platforms. Engineers, not a ticket router.
2. **Always on** — 24/7 monitoring and response against IST business hours for commercial work.
3. **Designed for the business** — architecture fitted to budget, regulation, and growth; not a catalogue dump.

Proof strip: location (Embassy TechVillage, Bengaluru) + ISO + retention figure if verified.

CTA: `primary` `Talk to an engineer` → `/contact`

This is a conversion checkpoint. Do not bury it.

---

## 9. Industries

**Tone:** `mute`  
**Layout:** horizontal list of industry names as large type buttons (Manrope 24–32px), hairline-separated. Hover: signal underline. Tap → `/industries/[slug]`.

No stock photos of factories and hospitals in v1. Type is enough and more premium.

If the industry list is not confirmed, this chapter becomes a single sentence + link to `/contact` (“We operate across regulated and high-availability environments”) rather than seven invented verticals.

---

## 10. Process

**Tone:** `light`  
**Layout:** five-step horizontal timeline on `lg`; vertical on mobile.

| Step | Name | One line |
|------|------|----------|
| 01 | Assess | Inventory, risk, and commercial constraints |
| 02 | Architect | Target infrastructure, security, and operating model |
| 03 | Implement | Migration, build, and cutover with rollback |
| 04 | Operate | 24/7 monitoring, support, and vendor management |
| 05 | Optimise | Quarterly review, cost, and resilience |

Link: `/process`

Do not use cheesy funnel graphics. Mono indices + hairline + title is the system.

---

## 11. Case studies

**Tone:** `mute`  
**Layout:** 3 `CardChapter` items max on the homepage.

**Format per card:**

- Industry (label)
- One outcome metric in mono (e.g. `↓ 40% unplanned downtime`) — only if real
- Two-line problem / action
- Link: `/work/[slug]`

**If real case studies are not provided:** do not fabricate companies. Ship this chapter as “Selected work” with anonymised verticals **only if** Thunder Edge supplies the outcomes. Otherwise skip the homepage chapter and keep `/work` as a coming route, or replace with a single “Ask for relevant references” CTA.

The current “Sarah Johnson / TechStart Solutions” quote is not to be used.

---

## 12. Technology partners

**Tone:** `light`  
**Layout:** `SectionHeader` + static logo row (not an infinite carnival marquee unless there are 8+ logos).

Named partners: Microsoft, HPE, Lenovo, plus cloud platforms if artwork is supplied.

Rules: official monochrome logo, consistent height (~28px), generous gaps, no greyscale-to-colour rainbow hover. Link to `/partners`.

Until logos are supplied: typeset partner names in Manrope 600, not broken image boxes.

---

## 13. Final CTA

**Tone:** `dark`  
**Layout:** centred, max-width 40rem. The only centred header on the page.

- Title: `Ready to put infrastructure on a proper footing?`
- Lead: `Tell us what you run today. We will come back with a clear operating recommendation — not a generic proposal deck.`
- Primary: `Request a consultation`
- Secondary: `See the process`

No form on the homepage. Forms live on `/contact` so the home LCP stays clean and the lead path is measurable.

---

## 14. Enterprise footer

**Tone:** `dark` (`navy-950`), but visually distinct from chapter 13 by a 1px white/10 rule and denser type.

**Structure:**

- Row 1: wordmark + one-line descriptor
- Row 2: four link columns (see sitemap)
- Row 3: address (full Embassy TechVillage block), hours (Mon–Fri 10:00–18:00 IST), 24/7 support line, email, WhatsApp
- Row 4: © year Thunder Edge Technologies · Privacy · Terms

No newsletter signup unless they will operate one. No social icons unless profiles exist.

---

## Scroll rhythm (tone map)

```text
1  dark
2  light
3  light
4  dark      ← signature
5  mute
6  light
7  mute
8  light     ← conversion
9  mute
10 light
11 mute
12 light
13 dark      ← conversion
14 dark
```

Two consecutive `light` sections (2–3) are intentional: trust then catalogue, both documentary. After that, alternate so the page breathes.

## Homepage modules (implementation mapping)

| # | Section component | Shared primitives |
|---|-------------------|-------------------|
| 1 | `Hero` | `Section`, `Button`, `TopologyFragment` |
| 2 | `TrustBar` | `CardMetric` |
| 3 | `SolutionsIndex` | `SectionHeader`, `CardSurface` |
| 4 | `InfrastructureMap` | `Section`, `TopologyCanvas` |
| 5 | `ManagedITChapter` | `Section`, `Split`, `Checklist` |
| 6 | `CloudChapter` | `Section`, `Split` |
| 7 | `SecurityChapter` | `Section`, `Split` |
| 8 | `WhyThunderEdge` | `SectionHeader`, `CardSurface`, `Button` |
| 9 | `IndustriesRail` | `Section` |
| 10 | `ProcessTimeline` | `SectionHeader` |
| 11 | `CaseStudiesPreview` | `CardChapter` |
| 12 | `PartnersRow` | `SectionHeader` |
| 13 | `FinalCta` | `Section`, `Button` |
| 14 | `SiteFooter` | — |
