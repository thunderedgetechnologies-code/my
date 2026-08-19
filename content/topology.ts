export type TopologyNode = {
  id: string
  label: string
  caption: string
  x: number
  y: number
}

export const topologyNodes: TopologyNode[] = [
  {
    id: "identity",
    label: "Identity",
    caption: "Who may enter the environment — accounts, devices, and the policies that bind them.",
    x: 400,
    y: 56,
  },
  {
    id: "endpoints",
    label: "Endpoints",
    caption: "Laptops, desktops, and cloud workplaces. The edge your people actually touch.",
    x: 88,
    y: 210,
  },
  {
    id: "network",
    label: "Network",
    caption: "The fabric that carries traffic between offices, cloud, and the people on it.",
    x: 400,
    y: 210,
  },
  {
    id: "cloud",
    label: "Cloud",
    caption: "Microsoft 365, Azure, VPS, and storage — capacity that can move with the business.",
    x: 712,
    y: 210,
  },
  {
    id: "security",
    label: "Security",
    caption: "Endpoint, email, and detection controls sitting on the path, not beside it.",
    x: 400,
    y: 360,
  },
  {
    id: "operations",
    label: "Operations",
    caption: "The 24/7 layer that watches the system, restores it, and reports what changed.",
    x: 400,
    y: 508,
  },
]

export const topologyEdges: [string, string][] = [
  ["identity", "network"],
  ["endpoints", "network"],
  ["network", "cloud"],
  ["network", "security"],
  ["security", "operations"],
]
