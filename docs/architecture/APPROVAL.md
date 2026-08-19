# Approval checklist

Reply to this proposal with **Approve** (optionally with notes) before any production website is implemented.

If a row is unmarked, implementation will use the **default** in the right column.

## Brand and design

| Decision | Default if you say nothing more | Your call |
|----------|----------------------------------|-----------|
| Visual identity “Edge System” as specified | Proceed | Approve / request changes |
| Manrope + IBM Plex Mono (mono for labels only) | Proceed | Manrope only |
| Cyan as signal, never as button fill | Proceed | |
| No lightning-bolt logo | Proceed | |
| Homepage 14-chapter architecture | Proceed | Reorder / drop a chapter |

## Content (please mark)

| Decision | Default | Your call |
|----------|---------|-----------|
| Statistics (500+ / 200+ / 10+ / 50+ / 98%) | Use only `10+`, `24/7`, `ISO` until you confirm the rest | Confirm all / send real numbers |
| Industries list of 7 | Use the proposed 7 | Send the real list |
| Case studies | Omit homepage chapter 11 until you send real outcomes | Send 2–3 |
| Partner logos | Typeset Microsoft, HPE, Lenovo | Attach files |
| Drop “Sarah Johnson / TechStart” quote | Drop | Replace with a real quote |
| Hosting / VPS / DaaS public prices | Pages without price tables until confirmed | Send current prices |
| Web & apps as secondary (not homepage hero) | Proceed | Elevate to primary |

## Business facts still missing

Please send:

- [ ] Public email address
- [ ] Public phone
- [ ] WhatsApp number (or “do not show”)
- [ ] Which ISO standard (e.g. ISO 9001 / 27001)
- [ ] Form destination (email to… / webhook / CRM)
- [ ] Any real leadership names for `/about`
- [ ] Trademark-approved partner artwork

## Engineering

| Decision | Default |
|----------|---------|
| Next.js App Router, TypeScript, Tailwind, shadcn, Lucide, Framer Motion | Proceed |
| Folder structure in `06-folder-structure.md` | Proceed |
| Component layers in `07-component-architecture.md` | Proceed |
| Implementation sequence in `08-implementation-plan.md` | Proceed |
| No CMS in v1 | Proceed |

## How to approve

A short reply is enough, for example:

> Approved. Use the defaults. Email is hello@…. WhatsApp is …. Omit unverified stats. Skip case studies for v1.

Implementation will not start until that approval exists.
