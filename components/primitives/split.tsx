import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function Split({
  reverse = false,
  className,
  children,
}: {
  reverse?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        "grid items-start gap-12 lg:grid-cols-12 lg:gap-16",
        reverse && "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1",
        className,
      )}
    >
      {children}
    </div>
  )
}

export function SplitCopy({ children }: { children: ReactNode }) {
  return <div className="lg:col-span-5">{children}</div>
}

export function SplitMedia({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={cn("lg:col-span-7", className)}>{children}</div>
}
