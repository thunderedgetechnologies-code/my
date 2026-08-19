# 4. Sitemap

Routes use Next.js App Router. URLs are stable, lowercase, hyphenated. Primary conversion path is always one click from the header: `/contact`.

```text
/
├── /services
│   ├── /services/managed-it
│   ├── /services/cloud
│   │   ├── /services/cloud/microsoft-365-azure
│   │   ├── /services/cloud/vps
│   │   ├── /services/cloud/storage
│   │   └── /services/cloud/desktop
│   ├── /services/cybersecurity
│   ├── /services/networking
│   ├── /services/hosting
│   └── /services/web-and-applications
├── /industries
│   └── /industries/[slug]
├── /work
│   └── /work/[slug]
├── /about
├── /process
├── /partners
├── /contact
├── /privacy
└── /terms
```

## Page intent

| Route | Purpose | Primary CTA |
|-------|---------|-------------|
| `/` | Qualify the firm in one scroll; route to the right service | Request consultation |
| `/services` | Full catalogue, grouped Operate / Cloud / Protect / Build | Talk to an engineer |
| `/services/managed-it` | Operating model, monitoring, SLAs, what’s included | Book an assessment |
| `/services/cloud` | Cloud practice overview; child products | Design a cloud path |
| `/services/cloud/microsoft-365-azure` | M365 + Azure migration and management | Plan a migration |
| `/services/cloud/vps` | Dedicated virtual infrastructure | Configure a VPS |
| `/services/cloud/storage` | Secure file services | Request storage design |
| `/services/cloud/desktop` | DaaS / cloud desktops | Pilot a desktop |
| `/services/cybersecurity` | Endpoint, email, SOC-oriented protection | Security review |
| `/services/networking` | LAN/WAN, infrastructure design and run | Network assessment |
| `/services/hosting` | Web hosting product | Choose a plan *(only if prices confirmed)* |
| `/services/web-and-applications` | Sites, apps, website-to-mobile | Start a project |
| `/industries` | Proof of domain context | See how we work |
| `/industries/[slug]` | Vertical-specific infrastructure concerns | Talk to a specialist |
| `/work` | Case study index | View a result |
| `/work/[slug]` | Problem → architecture → outcome | Discuss a similar brief |
| `/about` | Operating company, location, certifications, leadership if real | Contact |
| `/process` | Assess → Architect → Implement → Operate → Optimise | Begin an assessment |
| `/partners` | Microsoft, HPE, Lenovo, cloud platforms | Become a joint engagement |
| `/contact` | The conversion page. Form + office + hours + WhatsApp | Submit |
| `/privacy` `/terms` | Legal | — |

## Navigation mapping

**Header:** Services (mega) · Industries · Work · About · Contact · [Request consultation]

**Footer (four columns + legal):**

1. Company — About, Process, Partners, Work, Contact
2. Infrastructure — Managed IT, Cloud, Cybersecurity, Networking
3. Platforms — Microsoft 365 & Azure, VPS, Storage, Desktop, Hosting
4. Digital — Web & applications · Legal row: Privacy, Terms

## Redirects from the current site

Preserve inbound links after launch.

| Legacy path | New path |
|-------------|----------|
| `/` | `/` |
| `/contact` | `/contact` |
| `/networking-infrastructure` | `/services/networking` |
| `/microsoft-services` | `/services/cloud/microsoft-365-azure` |
| `/endpoint-security` | `/services/cybersecurity` |
| `/web-hosting` | `/services/hosting` |
| `/cloud-vps` | `/services/cloud/vps` |
| `/cloud-storage` | `/services/cloud/storage` |
| `/desktop-service` | `/services/cloud/desktop` |
| `/web-design` | `/services/web-and-applications` |

Any unknown legacy slug → `/services` (not a hard 404 if we can map it).

## Out of scope for v1

- Blog / insights (add `/insights` later if they will actually publish)
- Careers
- Customer portal / ticketing login
- Multi-language
- Dark-mode toggle
- Pricing calculators (unless commercial owners supply live prices)

## SEO notes (for later implementation)

- Unique `<title>` pattern: `{Page} — Thunder Edge Technologies`
- Home title: `Thunder Edge Technologies — Technology Infrastructure. Built for Business.`
- JSON-LD: `Organization` + `LocalBusiness` (Bengaluru address) + `Service` on service pages
- Canonical every indexable page
- `sitemap.xml` + `robots.txt`
- OG image: navy field, wordmark, page title in Manrope
