import { partners } from "./site"

export const hero = {
  overline: "Bengaluru · Enterprise IT",
  headline: "Technology infrastructure. Built for business.",
  lead: "Thunder Edge designs, operates, and secures the systems your company runs on — networks, cloud, endpoints, and the operations layer behind them.",
  primaryCta: { label: "Request a consultation", href: "#contact" },
  secondaryCta: { label: "View capabilities", href: "#solutions" },
  micro: ["24/7 operations", ...partners],
} as const

export const trust = [
  {
    kicker: "24/7",
    title: "Operations coverage",
    body: "Monitoring and support outside IST business hours, not only during the working day.",
  },
  {
    kicker: "ENG",
    title: "Certified engineers",
    body: "Practitioners across Microsoft, HPE, Lenovo, and major cloud platforms.",
  },
  {
    kicker: "CLOUD",
    title: "Cloud-first delivery",
    body: "Architecture that can move — on-premises, hybrid, or public cloud — without theatre.",
  },
  {
    kicker: "BLR",
    title: "Bengaluru based",
    body: "Operating from Embassy TechVillage, with a commercial presence in the city’s technology corridor.",
  },
] as const

export const solutions = {
  overline: "Capabilities",
  title: "Complete IT solutions for the business.",
  lead: "From the network to the cloud, we deliver the infrastructure stack that keeps operations available, secure, and able to grow.",
  items: [
    {
      index: "01",
      title: "Managed IT Services",
      body: "Proactive monitoring, maintenance, and a single operating team for the environment you already run.",
      href: "#managed-it",
    },
    {
      index: "02",
      title: "Cloud Solutions",
      body: "Azure, Microsoft 365, VPS, storage, and cloud desktops — designed as one practice, not a product list.",
      href: "#cloud",
    },
    {
      index: "03",
      title: "Cybersecurity",
      body: "Endpoint, email, and detection controls operated as a perimeter — not a one-time software install.",
      href: "#cybersecurity",
    },
    {
      index: "04",
      title: "Networking & Infrastructure",
      body: "Planning, build, and care of the LAN, WAN, and on-premises systems the rest of the stack depends on.",
      href: "#solutions",
    },
    {
      index: "05",
      title: "Hosting & cloud platforms",
      body: "Web hosting, virtual servers, and storage with uptime, backup, and access designed for commercial use.",
      href: "#cloud",
    },
    {
      index: "06",
      title: "Digital workplace",
      body: "Microsoft 365 and Desktop as a Service so people can work from the devices they already have.",
      href: "#cloud",
    },
  ],
} as const

export const infrastructure = {
  overline: "Operating model",
  title: "One environment. Clearly connected.",
  lead: "Identity, network, cloud, and security are not separate products. They are one system. Thunder Edge designs and runs it as such.",
} as const

export const managedIt = {
  overline: "Managed IT",
  title: "Operations that stay available.",
  body: "Leave the day-to-day of infrastructure with a team that already lives in Microsoft, HPE, and Lenovo environments. We monitor, patch, and respond so your people can stay on the work that pays.",
  includes: [
    "Proactive monitoring and alerting",
    "Patching and maintenance windows",
    "Helpdesk and vendor coordination",
    "Health reporting your leadership can read",
  ],
  steps: [
    { index: "01", title: "Detect", body: "Signals from endpoints, network, and cloud land in one operations view." },
    { index: "02", title: "Diagnose", body: "Engineers isolate cause before the incident becomes a business outage." },
    { index: "03", title: "Restore", body: "Response continues outside IST office hours when the environment requires it." },
    { index: "04", title: "Report", body: "You see what happened, what changed, and what we recommend next." },
  ],
  cta: { label: "Talk about managed IT", href: "#contact" },
} as const

export const cloud = {
  overline: "Cloud",
  title: "Infrastructure that can move.",
  body: "We treat cloud as an operating practice: Microsoft 365 and Azure where they fit, dedicated VPS and storage where they do not, and cloud desktops when the workplace has to travel.",
  links: [
    { label: "Microsoft 365 & Azure", body: "Migration, identity, and ongoing management of the Microsoft estate." },
    { label: "Cloud VPS", body: "Dedicated compute with root access, NVMe storage, and DDoS protection." },
    { label: "Cloud storage", body: "Encrypted file services with versioning and access control." },
    { label: "Desktop as a Service", body: "Windows desktops delivered from the cloud, with backup built in." },
  ],
  cta: { label: "Design a cloud path", href: "#contact" },
} as const

export const security = {
  overline: "Security",
  title: "The perimeter, operated.",
  body: "Endpoint protection, email and web controls, detection, and response — run as a control set, not a fear campaign. The aim is a perimeter you can explain to a board and operate on a Tuesday.",
  capabilities: [
    { title: "Endpoint", body: "Threat protection, device control, and a single console across the fleet." },
    { title: "Email & web", body: "Filtering and policy so the most common path in is not left open." },
    { title: "Detection & response", body: "Behavioural analysis, automated action, and an incident path when it matters." },
    { title: "Reporting", body: "Evidence for internal audit and the controls your customers already ask about." },
  ],
  cta: { label: "Request a security review", href: "#contact" },
} as const

export const why = {
  overline: "Why Thunder Edge",
  title: "Operators, not a ticket router.",
  lead: "We take on the infrastructure the business actually depends on, then stay with it — design, cutover, and the unglamorous work of keeping it available.",
  reasons: [
    {
      title: "Certified operators",
      body: "Engineers with depth across Microsoft, HPE, Lenovo, and major cloud platforms — the stack we name is the stack we run.",
    },
    {
      title: "Always on",
      body: "Commercial conversations in IST business hours. Monitoring and support that do not stop at 6pm.",
    },
    {
      title: "Designed for the business",
      body: "Architecture fitted to budget, regulation, and growth. Not a catalogue dump dressed as a strategy.",
    },
  ],
  cta: { label: "Talk to an engineer", href: "#contact" },
} as const

export const industries = {
  overline: "Industries",
  title: "Infrastructure for demanding environments.",
  lead: "We do not claim a proprietary playbook for every vertical. We do design and operate the networks, cloud, and controls that organisations in these sectors typically depend on.",
  items: [
    "Financial services",
    "Healthcare and life sciences",
    "Manufacturing and logistics",
    "Professional services",
    "Education",
    "Retail and ecommerce",
    "Technology and SaaS",
  ],
} as const

export const process = {
  overline: "Process",
  title: "How an engagement actually runs.",
  lead: "A short sequence. No funnel graphics. Each stage has an owner, an artefact, and a decision.",
  steps: [
    {
      index: "01",
      title: "Assess",
      body: "Inventory, risk, and the commercial constraints that will actually govern the design.",
    },
    {
      index: "02",
      title: "Architect",
      body: "Target infrastructure, identity, security, and the operating model to keep it.",
    },
    {
      index: "03",
      title: "Implement",
      body: "Build, migrate, and cut over with a rollback path — not a hope-based go-live.",
    },
    {
      index: "04",
      title: "Operate",
      body: "Monitoring, support, patching, and vendor management as a standing service.",
    },
    {
      index: "05",
      title: "Optimise",
      body: "Periodic review of cost, resilience, and what the business now needs that it did not.",
    },
  ],
} as const

export const partnersSection = {
  overline: "Technology partners",
  title: "Platforms we build and operate on.",
  lead: "We work with industry platforms our engineers already run in production. Names are typeset until official artwork is supplied.",
  names: partners,
} as const

export const finalCta = {
  overline: "Engagement",
  title: "Ready to put infrastructure on a proper footing?",
  lead: "Tell us what you run today. We will come back with a clear operating recommendation — not a generic proposal deck.",
  secondary: { label: "See the process", href: "#process" },
} as const
