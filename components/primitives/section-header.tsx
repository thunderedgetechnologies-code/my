import { cn } from "@/lib/utils"

export function SectionHeader({
  overline,
  title,
  lead,
  align = "left",
  tone = "light",
  className,
}: {
  overline?: string
  title: string
  lead?: string
  align?: "left" | "center"
  tone?: "light" | "dark"
  className?: string
}) {
  const dark = tone === "dark"

  return (
    <div
      className={cn(
        "max-w-xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {overline ? (
        <p
          className={cn(
            "font-mono text-[12px] font-medium tracking-[0.12em] uppercase",
            dark ? "text-white/55" : "text-charcoal-500",
            align === "left" &&
              "flex items-center gap-3 before:h-px before:w-4 before:bg-signal",
            align === "center" && "justify-center",
          )}
        >
          {overline}
        </p>
      ) : null}
      <h2
        className={cn(
          "mt-4 text-[28px] leading-[1.18] font-bold tracking-[-0.02em] lg:text-4xl",
          dark ? "text-white" : "text-charcoal-900",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed lg:text-lg",
            dark ? "text-white/64" : "text-charcoal-700",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  )
}
