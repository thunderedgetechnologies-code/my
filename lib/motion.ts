export const motionEnter = {
  duration: 0.5,
  ease: [0.16, 1, 0.3, 1] as const,
}

export const motionFast = {
  duration: 0.16,
  ease: [0.2, 0.8, 0.2, 1] as const,
}

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export const stagger = {
  show: {
    transition: { staggerChildren: 0.06 },
  },
}
