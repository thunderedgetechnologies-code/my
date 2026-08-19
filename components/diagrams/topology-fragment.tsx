export function TopologyFragment({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 520"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M240 70 V200 H420 M240 200 H70 M240 200 V340 V460"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1"
      />
      <path
        d="M240 200 V340"
        stroke="#1AA7C2"
        strokeWidth="1.25"
        opacity="0.85"
      />
      {[
        { x: 240, y: 70, label: "Identity" },
        { x: 70, y: 200, label: "Endpoints" },
        { x: 240, y: 200, label: "Network" },
        { x: 420, y: 200, label: "Cloud" },
        { x: 240, y: 340, label: "Security" },
        { x: 240, y: 460, label: "Operations" },
      ].map((node) => (
        <g key={node.label} transform={`translate(${node.x} ${node.y})`}>
          <circle r="22" fill="#121A2C" stroke="rgba(255,255,255,0.18)" />
          <circle r="3" fill={node.label === "Security" ? "#1AA7C2" : "rgba(255,255,255,0.7)"} />
          <text
            y="40"
            textAnchor="middle"
            fill="rgba(255,255,255,0.55)"
            fontSize="10"
            fontFamily="var(--font-ibm-plex-mono), ui-monospace, monospace"
            letterSpacing="0.08em"
          >
            {node.label.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  )
}
