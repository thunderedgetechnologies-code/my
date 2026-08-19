/**
 * Replaceable site identity and contact details.
 * Update this file when public contact information changes.
 */
export const site = {
  name: "Thunder Edge Technologies",
  shortName: "Thunder Edge",
  tagline: "Technology Infrastructure. Built for Business.",
  description:
    "Thunder Edge designs, operates, and secures the technology infrastructure that businesses run on — networks, cloud, endpoints, and the operations layer behind them.",
  url: "https://thunderedgetechnologies.com",
  locale: "en_IN",
} as const

/**
 * Public contact details taken from the current website.
 * Empty strings are intentional where the live site did not publish a value.
 * Fill these in to surface email, phone, or WhatsApp in the UI.
 */
export const contact = {
  email: "",
  phone: "",
  /** E.164 digits only, no plus sign. Leave empty to hide WhatsApp. */
  whatsapp: "",
  address: {
    line1: "BLOCK-L, WeWork Embassy TechVillage",
    line2: "Outer Ring Rd, Devarabisanahalli, Bellandur",
    city: "Bengaluru",
    region: "Karnataka",
    postalCode: "560103",
    country: "India",
  },
  hours: {
    days: "Monday – Friday",
    time: "10:00 AM – 6:00 PM IST",
    note: "24/7 support available",
  },
  formResponse: "We will get back to you within 24 hours during business hours.",
} as const

export const partners = ["Microsoft", "HPE", "Lenovo"] as const

export const nav = {
  links: [
    { label: "Services", href: "#solutions" },
    { label: "Industries", href: "#industries" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
  cta: { label: "Request a consultation", href: "#contact" },
} as const

export const megaMenu = [
  {
    title: "Operate",
    items: [
      { label: "Managed IT Services", href: "#managed-it" },
      { label: "Networking & Infrastructure", href: "#solutions" },
    ],
  },
  {
    title: "Cloud",
    items: [
      { label: "Cloud Solutions", href: "#cloud" },
      { label: "Microsoft 365 & Azure", href: "#cloud" },
      { label: "Cloud VPS", href: "#cloud" },
      { label: "Cloud Storage", href: "#cloud" },
      { label: "Desktop as a Service", href: "#cloud" },
      { label: "Web Hosting", href: "#cloud" },
    ],
  },
  {
    title: "Protect & Build",
    items: [
      { label: "Cybersecurity", href: "#cybersecurity" },
      { label: "Web & applications", href: "#solutions" },
    ],
  },
] as const

export const footerNav = {
  company: [
    { label: "Process", href: "#process" },
    { label: "Partners", href: "#partners" },
    { label: "Contact", href: "#contact" },
  ],
  infrastructure: [
    { label: "Managed IT", href: "#managed-it" },
    { label: "Cloud", href: "#cloud" },
    { label: "Cybersecurity", href: "#cybersecurity" },
    { label: "Networking", href: "#solutions" },
  ],
  platforms: [
    { label: "Microsoft 365 & Azure", href: "#cloud" },
    { label: "VPS", href: "#cloud" },
    { label: "Storage", href: "#cloud" },
    { label: "Desktop", href: "#cloud" },
    { label: "Hosting", href: "#cloud" },
  ],
  digital: [{ label: "Web & applications", href: "#solutions" }],
} as const

export const serviceInterests = [
  "Managed IT Services",
  "Cloud Solutions",
  "Microsoft 365 & Azure",
  "Cybersecurity",
  "Networking & Infrastructure",
  "Web Hosting",
  "Cloud VPS",
  "Cloud Storage",
  "Desktop as a Service",
  "Web & applications",
  "General inquiry",
] as const

export function formatAddress() {
  const { line1, line2, city, region, postalCode, country } = contact.address
  return `${line1}, ${line2}, ${city}, ${region} ${postalCode}, ${country}`
}
