export const defaultSite = {
  name: "Thunder Edge Technologies",
  shortName: "Thunder Edge",
  tagline: "Technology infrastructure, built for business.",
  description:
    "Thunder Edge Technologies delivers web hosting, website design, cloud (VPS, storage, DaaS), and corporate IT — networking, switches, and software licensing — from Bengaluru.",
  url: "https://thunderedgetechnologies.com",
  portalUrl: "https://cloud.thunderedgetechnologies.com/",
  locale: "en_IN",
  email: "thunderedgetechnologies@gmail.com",
  phone: "+91 99449 41588",
  whatsapp: "919944941588",
  addressLine1: "BLOCK-L, WeWork Embassy TechVillage",
  addressLine2: "Outer Ring Rd, Devarabisanahalli, Bellandur",
  city: "Bengaluru",
  region: "Karnataka",
  postalCode: "560103",
  country: "India",
  hours: "Monday – Friday, 10:00 AM – 6:00 PM IST",
  hoursNote: "24/7 support available for managed services",
  heroEyebrow: "Web hosting · Cloud · Corporate IT",
  heroTitle: "We run the technology. You run the business.",
  heroSubtitle:
    "Thunder Edge Technologies designs, hosts, and operates the infrastructure growing companies depend on — from websites and cloud desktops to networks, licensing, and day-to-day IT.",
};

export const services = [
  {
    slug: "web-hosting",
    title: "Web Hosting",
    nav: "Hosting",
    eyebrow: "Always-on presence",
    summary:
      "Fast, secure hosting with the control panels your team already knows — cPanel and Plesk — plus domain registration and transfers.",
    href: "/services/web-hosting",
    icon: "server",
    points: [
      "Shared, reseller, and dedicated hosting",
      "Domain registration and transfers",
      "cPanel and Plesk control panels",
      "SSL, backups, and uptime monitoring",
    ],
  },
  {
    slug: "website-design",
    title: "Website Design",
    nav: "Web Design",
    eyebrow: "Digital presence",
    summary:
      "Corporate websites, landing pages, and product sites engineered to convert enquiries — not just look finished.",
    href: "/services/website-design",
    icon: "layout",
    points: [
      "Corporate and brand websites",
      "Enquiry and sales funnels",
      "CMS-ready page structures",
      "Performance and SEO foundations",
    ],
  },
  {
    slug: "cloud",
    title: "Cloud Services",
    nav: "Cloud",
    eyebrow: "Scale on demand",
    summary:
      "VPS, cloud storage, and Desktop as a Service so teams can work from anywhere without owning the hardware stack.",
    href: "/services/cloud",
    icon: "cloud",
    points: [
      "Cloud VPS and dedicated servers",
      "Secure cloud storage",
      "Desktop as a Service (DaaS)",
      "Microsoft 365 and Azure workloads",
    ],
  },
  {
    slug: "it-services",
    title: "Corporate IT",
    nav: "IT Services",
    eyebrow: "Operate with confidence",
    summary:
      "Networking, switching, endpoint setup, and software licensing — the practical layer that keeps offices productive.",
    href: "/services/it-services",
    icon: "network",
    points: [
      "LAN, WAN, and switching",
      "Microsoft and Adobe licensing",
      "Endpoint and desktop services",
      "Managed monitoring and support",
    ],
  },
] as const;

export const cloudProducts = [
  {
    title: "Cloud VPS",
    copy: "Isolated virtual servers for applications that need predictable compute, root access, and room to grow.",
  },
  {
    title: "Cloud Storage",
    copy: "Centralised file storage with controlled access for teams that have outgrown local disks and USB drives.",
  },
  {
    title: "Desktop as a Service",
    copy: "Windows desktops in the cloud — useful for distributed teams, contractors, and secure remote work.",
  },
  {
    title: "Dedicated Servers",
    copy: "When a VPS is no longer enough: dedicated hardware for databases, high-traffic sites, and isolation requirements.",
  },
] as const;

export const itProducts = [
  {
    title: "Networking & switches",
    copy: "Structured cabling, switching, Wi-Fi, and the diagrams your facilities and audit teams actually need.",
  },
  {
    title: "Software licensing",
    copy: "Microsoft 365, Adobe Creative Cloud, and other commercial licences procured and renewed without the guesswork.",
  },
  {
    title: "Endpoints & desktops",
    copy: "Laptops and desktops specified, imaged, and supported so new hires are productive on day one.",
  },
  {
    title: "Managed IT",
    copy: "Monitoring, patching, and a named team that already knows your environment when something breaks.",
  },
] as const;

export const processSteps = [
  {
    n: "01",
    title: "Discover",
    copy: "We map what you run today — sites, users, licences, and the gaps that slow the business down.",
  },
  {
    n: "02",
    title: "Design",
    copy: "A practical architecture: hosting or cloud, network, identity, and the support model that fits your team.",
  },
  {
    n: "03",
    title: "Deploy",
    copy: "Migration with a written cutover plan. No surprise downtime, no orphaned credentials.",
  },
  {
    n: "04",
    title: "Operate",
    copy: "Ongoing hosting, licensing, and IT operations so you are not one resignation away from institutional knowledge.",
  },
] as const;

export const partners = [
  { name: "Microsoft", src: "/brand/partner-microsoft.png" },
  { name: "Hewlett Packard Enterprise", src: "/brand/partner-hpe.png" },
  { name: "Lenovo", src: "/brand/partner-lenovo.png" },
  { name: "Plesk", src: "/brand/partner-plesk.png" },
  { name: "cPanel", src: "/brand/partner-cpanel.png" },
] as const;

export const serviceInterests = [
  "Web Hosting",
  "Website Design",
  "Cloud VPS",
  "Cloud Storage",
  "Desktop as a Service",
  "Networking & Switches",
  "Software Licensing",
  "Managed IT",
  "ELVIXAA — Fashion Jewels",
  "3D Printing (upcoming)",
  "General enquiry",
] as const;

export const brands = [
  {
    slug: "elvixaa",
    name: "ELVIXAA",
    kicker: "House brand",
    title: "Premium fashion jewels",
    copy: "ELVIXAA is our jewellery house — refined pieces designed for people who want presence without noise. Explore the collection story and request a private viewing.",
    href: "/brands/elvixaa",
    cta: "Visit ELVIXAA",
  },
  {
    slug: "3d-printing",
    name: "3D Printing",
    kicker: "Upcoming",
    title: "A new brand, in production",
    copy: "We are building a dedicated 3D-printing brand for prototypes, short runs, and designed objects. Join the waitlist and we will write when the studio opens.",
    href: "/brands/3d-printing",
    cta: "Join the waitlist",
  },
] as const;

export function phoneDigits(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.length === 10) digits = `91${digits}`;
  return digits;
}

export function telHref(phone: string) {
  const digits = phoneDigits(phone);
  return digits ? `tel:+${digits}` : "";
}

export function whatsappHref(number: string) {
  const digits = phoneDigits(number);
  return digits ? `https://wa.me/${digits}` : "";
}

export function formatAddress(s: {
  addressLine1: string;
  addressLine2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}) {
  return `${s.addressLine1}, ${s.addressLine2}, ${s.city}, ${s.region} ${s.postalCode}, ${s.country}`;
}
