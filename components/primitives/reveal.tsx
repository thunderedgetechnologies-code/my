"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"
import { fadeUp, motionEnter } from "@/lib/motion"
import { cn } from "@/lib/utils"

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={cn(className)}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={fadeUp}
      transition={{ ...motionEnter, delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  )
}
