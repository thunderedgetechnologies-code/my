# 2. Visual identity

## Positioning

**Thunder Edge Technologies**  
**Technology Infrastructure. Built for Business.**

The brand should feel like an operator of serious systems: precise, calm, and commercially confident. It should not feel like a startup landing page, a colourful agency template, or a consumer hosting storefront.

## Design system name

**Edge System**

Internal name for tokens, components, and documentation. Not customer-facing.

## Concept

Thunder Edge sits at the perimeter where business operations meet infrastructure — identity, network, cloud, endpoint, and the operations layer that keeps them available.

Visual idea: **a control surface, not a brochure.**

- A disciplined grid (infrastructure)
- A single signal colour used like a status LED (the “edge”)
- Typography that is large, quiet, and commercial
- Diagrams as first-class design objects
- Photography that is architectural and operational, never “people pointing at a laptop”

This is deliberately unlike the current site, which is card-heavy, promotional, and template-like.

## Brand personality

| Be | Do not be |
|----|-----------|
| Precise | Playful |
| Technical | Jargon-drunk |
| Calm | Aggressive “cyber” |
| Premium | Decorative |
| Trustworthy | Salesy |
| Modern | Trendy |
| Fast | Busy |

Voice: short sentences. Concrete nouns (network, identity, SLA, endpoint, Azure). No “empowering your journey.” No lightning-bolt motifs, circuit-board backgrounds, or 3D isometric clip art.

## Logo direction (to be designed in implementation, after approval)

Do **not** use a lightning bolt. It reads as energy utility or gamer peripheral.

Recommended mark:

- Geometric wordmark: **THUNDER EDGE** in Manrope ExtraBold, slight negative tracking
- Optional symbol: a right-angle “edge” bracket or truncated T that can sit in a square favicon
- Lockup: mark + wordmark + the one-line descriptor *Technology Infrastructure*

Colourways:

- Dark navy on white (default nav, print, light sections)
- White on navy (hero, footer, dark panels)
- No cyan logo fill. Cyan may appear only as a 2px signal rule under the wordmark in dark contexts, if needed.

## Art direction

### Surfaces

- Large uninterrupted fields of white or deep navy
- Hairline dividers (`1px`) instead of heavy cards
- Occasional light neutral bands (`#F4F6F8`) to group related content
- Dark sections reserved for: hero, infrastructure visualization, final CTA, footer

### Imagery

Prefer:

- Empty or near-empty server corridors, structured cabling, NOC glass, Bengaluru commercial architecture at dusk
- Abstract technical diagrams generated in-product (SVG), not stock “cloud” illustrations
- Real office / WeWork Embassy TechVillage photography if available

Avoid:

- Handshake stock
- Diverse team pointing at screens
- Padlock + binary code collages
- Purple/blue mesh gradients
- Floating 3D clouds

### Diagram language

The connected-infrastructure section is the brand’s signature artefact. It should look like a simplified topology map:

- Nodes as small labelled discs
- Links as 1px strokes
- Active path in cyan
- Inactive paths in low-contrast navy
- Hover reveals a short operational sentence, not a marketing paragraph

## Accent discipline

Electric blue/cyan is a **signal**, not a theme.

Allowed uses:

- Focus rings
- Active nav indicator
- One hairline under a section label
- Active node / path in diagrams
- Link underline on hover
- Form focus border
- A single 4px vertical tick on the primary CTA (not a cyan fill)

Forbidden uses:

- Cyan gradient buttons
- Cyan hero backgrounds
- Cyan icon-circle grids
- Cyan section fills
- Glow / bloom effects around type

If a screen uses cyan in more than three places, it is overused.

## Competitive differentiation vs the current site

| Current site | Proposed identity |
|--------------|-------------------|
| Promotional headline + dual CTAs in a colourful hero | Editorial headline, one primary CTA, restrained secondary |
| Six equal icon cards | Unequal editorial service chapters + a system map |
| Fake-feeling testimonial carousel | Metric-led case studies, or none |
| Dense contact form in the footer of the home page | Dedicated contact page; home ends on a focused CTA |
| Generic “Why choose us” icon row | Proof: process, partners, operating model |
| Template spacing and card elevation | Hairlines, whitespace, typographic hierarchy |

## Motion character

Motion should feel like a well-engineered instrument panel coming online — not a marketing animation.

- Short, decelerating
- Once per element (no loops except partner marquee, and even that is optional)
- Diagram paths may draw once on enter
- No parallax that causes layout shift
- `prefers-reduced-motion`: instant state, no path drawing
