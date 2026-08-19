"use client"

import { useMemo, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { topologyEdges, topologyNodes } from "@/content/topology"
import { cn } from "@/lib/utils"

function nodeById(id: string) {
  const node = topologyNodes.find((item) => item.id === id)
  if (!node) throw new Error(`Unknown topology node: ${id}`)
  return node
}

function connectedIds(id: string) {
  const related = new Set<string>([id])
  for (const [a, b] of topologyEdges) {
    if (a === id || b === id) {
      related.add(a)
      related.add(b)
    }
  }
  return related
}

export function TopologyCanvas() {
  const [active, setActive] = useState("network")
  const reduce = useReducedMotion()
  const highlighted = useMemo(() => connectedIds(active), [active])
  const activeNode = nodeById(active)

  return (
    <div>
      <div className="mb-8 max-w-lg lg:hidden">
        <p className="font-mono text-[12px] tracking-[0.12em] text-signal uppercase">
          {activeNode.label}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-white/64">
          {activeNode.caption}
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/10 bg-navy-900/60">
        <svg
          viewBox="0 0 800 560"
          className="hidden h-auto w-full lg:block"
          role="img"
          aria-labelledby="topology-title topology-desc"
        >
          <title id="topology-title">Connected IT infrastructure</title>
          <desc id="topology-desc">
            Identity, endpoints, network, cloud, security, and operations as one
            system.
          </desc>
          {topologyEdges.map(([from, to], index) => {
            const a = nodeById(from)
            const b = nodeById(to)
            const on = highlighted.has(from) && highlighted.has(to)
            return (
              <motion.path
                key={`${from}-${to}`}
                d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`}
                stroke={on ? "#1AA7C2" : "#1C2740"}
                strokeWidth={on ? 1.5 : 1}
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: reduce ? 0 : 0.9, delay: index * 0.08 }}
              />
            )
          })}
          {topologyNodes.map((node) => {
            const on = highlighted.has(node.id)
            const selected = node.id === active
            return (
              <g
                key={node.id}
                transform={`translate(${node.x} ${node.y})`}
                tabIndex={0}
                role="button"
                aria-pressed={selected}
                aria-label={node.label}
                className="cursor-pointer outline-none"
                onFocus={() => setActive(node.id)}
                onMouseEnter={() => setActive(node.id)}
                onClick={() => setActive(node.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    setActive(node.id)
                  }
                }}
              >
                <circle
                  r={selected ? 28 : 24}
                  fill="#121A2C"
                  stroke={on ? "#1AA7C2" : "rgba(255,255,255,0.16)"}
                  strokeWidth={selected ? 1.5 : 1}
                />
                <circle r="3" fill={selected ? "#1AA7C2" : "rgba(255,255,255,0.7)"} />
                <text
                  y="44"
                  textAnchor="middle"
                  fill={selected ? "#FFFFFF" : "rgba(255,255,255,0.55)"}
                  fontSize="11"
                  fontFamily="var(--font-ibm-plex-mono), ui-monospace, monospace"
                  letterSpacing="0.1em"
                >
                  {node.label.toUpperCase()}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="divide-y divide-white/10 lg:hidden">
          {topologyNodes.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => setActive(node.id)}
              className={cn(
                "flex w-full flex-col items-start px-5 py-4 text-left transition-colors",
                node.id === active ? "bg-white/5" : "hover:bg-white/5",
              )}
            >
              <span className="font-mono text-[11px] tracking-[0.12em] text-white/45 uppercase">
                {node.label}
              </span>
              {node.id === active ? (
                <span className="mt-2 text-sm leading-relaxed text-white/70">
                  {node.caption}
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 hidden max-w-md text-sm leading-relaxed text-white/64 lg:block">
        <span className="font-mono text-[11px] tracking-[0.12em] text-signal uppercase">
          {activeNode.label}
        </span>
        <span className="mt-2 block">{activeNode.caption}</span>
      </p>
    </div>
  )
}
