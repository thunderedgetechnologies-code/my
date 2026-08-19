import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Container } from "@/components/layout/container"

const tones = {
  light: "bg-white text-charcoal-900",
  mute: "bg-neutral-50 text-charcoal-900",
  dark: "bg-navy-950 text-white",
} as const

export function Section({
  id,
  tone = "light",
  className,
  children,
}: {
  id?: string
  tone?: keyof typeof tones
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-20 lg:py-28", tones[tone], className)}
    >
      <Container>{children}</Container>
    </section>
  )
}
