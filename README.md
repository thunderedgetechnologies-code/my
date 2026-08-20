# Thunder Edge Technologies

Corporate website for **Thunder Edge Technologies** — web hosting, website design, cloud (VPS, storage, DaaS), and corporate IT (networking, switches, software licensing). House brand **ELVIXAA** (premium fashion jewels). Upcoming 3D-printing brand waitlist.

The visual system takes cues from contemporary IT consultancies (dark navy hero, service modules, numbered process) and professional services firms (whitespace, editorial type) — not a clone of either reference.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Website admin (separate login)

This is **not** the customer hosting portal at [cloud.thunderedgetechnologies.com](https://cloud.thunderedgetechnologies.com/). It is a private CMS for this marketing site.

- URL: `/admin/login`
- Default username: `admin`
- Default password: `ThunderEdge@Admin`

Change the password under **Admin → Settings** after first login. In production set `AUTH_SECRET`, `ADMIN_USERNAME`, and `ADMIN_PASSWORD` in the environment **before** the first boot (the password is hashed into `data/cms.json` on first run).

From the admin you can:

- Read and update **enquiries / sales** leads
- **Create, edit, unpublish, and delete pages** (live at `/p/your-slug`, optional nav)
- Edit homepage headline, address, email, phone, and WhatsApp

## Public pages

| Path | Purpose |
| --- | --- |
| `/` | Corporate home, services, brands, enquiry |
| `/about` | Company |
| `/services` | Service index |
| `/services/web-hosting` | Hosting, domains, cPanel / Plesk |
| `/services/website-design` | Websites and conversion |
| `/services/cloud` | VPS, storage, DaaS, dedicated |
| `/services/it-services` | Networks, switches, licensing |
| `/brands/elvixaa` | ELVIXAA jewellery |
| `/brands/3d-printing` | Upcoming print brand waitlist |
| `/enquiry` | Sales / consultation |
| `/contact` | Office and message form |

Logo artwork is taken from the previous Thunder Edge preview (lightning mark + wordmark). Partner marks: Microsoft, HPE, Lenovo, Plesk, cPanel.

## Notes

- Enquiries are stored in `data/cms.json` on the server disk. Point that file at persistent storage in production, or replace the store with a database.
- Phone: +91 99449 41588. WhatsApp uses the same number (floating button on every public page). You can still change both in Admin → Settings.
