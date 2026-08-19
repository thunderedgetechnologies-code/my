import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-colors duration-160 outline-none select-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-navy-900 text-white hover:bg-navy-800 active:bg-navy-950 focus-visible:ring-offset-white",
        outline:
          "border-neutral-200 bg-transparent text-charcoal-900 hover:bg-neutral-50 focus-visible:ring-offset-white",
        secondary:
          "border-neutral-200 bg-transparent text-charcoal-900 hover:bg-neutral-50 focus-visible:ring-offset-white",
        ghost:
          "text-charcoal-700 hover:text-charcoal-900 focus-visible:ring-offset-white",
        inverse:
          "bg-white text-navy-900 hover:bg-white/90 focus-visible:ring-offset-navy-950",
        "inverse-secondary":
          "border-white/20 bg-transparent text-white hover:bg-white/5 focus-visible:ring-offset-navy-950",
        destructive:
          "bg-danger/10 text-danger hover:bg-danger/20 focus-visible:ring-danger",
        link: "text-charcoal-900 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-[18px]",
        xs: "h-6 gap-1 rounded-sm px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-9 px-3.5 text-[13px]",
        lg: "h-[52px] px-[22px] text-base",
        icon: "size-11",
        "icon-xs": "size-6 rounded-sm [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
