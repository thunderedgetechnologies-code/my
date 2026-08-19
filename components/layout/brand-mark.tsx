import { cn } from "@/lib/utils"

export function BrandMark({
  className,
  invert = false,
}: {
  className?: string
  invert?: boolean
}) {
  const stroke = invert ? "#FFFFFF" : "#0B1220"

  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("size-8", className)}
    >
      <rect
        x="4"
        y="4"
        width="24"
        height="24"
        rx="2"
        fill="none"
        stroke={stroke}
        strokeWidth="1.25"
      />
      <path
        d="M10 22V10h8"
        fill="none"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinecap="square"
      />
      <path d="M18 10h4v4" fill="none" stroke={stroke} strokeWidth="1.75" />
    </svg>
  )
}

export function BrandLockup({
  invert = false,
  compact = false,
}: {
  invert?: boolean
  compact?: boolean
}) {
  return (
    <a href="#top" className="group flex items-center gap-3">
      <BrandMark invert={invert} />
      <span className="flex flex-col">
        <span
          className={cn(
            "text-[13px] font-bold tracking-[0.08em] uppercase",
            invert ? "text-white" : "text-navy-900",
          )}
        >
          Thunder Edge
        </span>
        {compact ? null : (
          <span
            className={cn(
              "hidden text-[11px] tracking-[0.04em] sm:block",
              invert ? "text-white/55" : "text-charcoal-500",
            )}
          >
            Technologies
          </span>
        )}
      </span>
    </a>
  )
}
