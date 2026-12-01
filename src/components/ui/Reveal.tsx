"use client"

import * as React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"

interface RevealProps extends HTMLMotionProps<"div"> {
  delay?: number
  y?: number
  x?: number
}

/** Fades and springs its children into view once, when scrolled to. */
export function Reveal({ children, delay = 0, y = 28, x = 0, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 220, damping: 24, delay }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
