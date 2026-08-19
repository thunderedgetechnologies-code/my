export function StackDiagram() {
  const layers = [
    { label: "Workplace", detail: "M365 · DaaS" },
    { label: "Cloud", detail: "Azure · VPS · Storage" },
    { label: "Network", detail: "LAN · WAN · Identity" },
    { label: "Operations", detail: "Monitor · Restore · Report" },
  ]

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-6 lg:p-8">
      <p className="font-mono text-[11px] tracking-[0.12em] text-charcoal-500 uppercase">
        Stack
      </p>
      <ol className="mt-6 space-y-0">
        {layers.map((layer, index) => (
          <li
            key={layer.label}
            className="flex items-center justify-between border-t border-neutral-100 py-4 first:border-t-0"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-[11px] text-charcoal-500">
                0{index + 1}
              </span>
              <span className="text-base font-semibold text-charcoal-900">
                {layer.label}
              </span>
            </div>
            <span className="font-mono text-[11px] tracking-[0.06em] text-charcoal-500">
              {layer.detail}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
