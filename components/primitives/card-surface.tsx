import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function CardSurface({
  className,
  children,
  href,
}: {
  className?: string
  children: ReactNode
  href?: string
}) {
  const classes = cn(
    "rounded-lg border border-neutral-200 bg-white p-6 transition-all duration-200",
    href &&
      "block hover:-translate-y-0.5 hover:border-navy-900/15 hover:shadow-[0_8px_24px_rgba(11,18,32,0.06)]",
    className,
  )

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return <div className={classes}>{children}</div>
}

export function CardMetric({
  value,
  label,
  body,
  className,
}: {
  value: string
  label: string
  body?: string
  className?: string
}) {
  return (
    <div className={cn("px-0 py-6 lg:px-8 lg:py-0", className)}>
      <p className="font-mono text-sm font-medium tracking-[0.08em] text-charcoal-500">
        {value}
      </p>
      <p className="mt-3 text-lg font-semibold text-charcoal-900">{label}</p>
      {body ? (
        <p className="mt-2 text-sm leading-relaxed text-charcoal-700">{body}</p>
      ) : null}
    </div>
  )
}
