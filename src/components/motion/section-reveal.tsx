"use client"

import { motion, useReducedMotion } from "framer-motion"
import { useEffect, useState } from "react"

interface SectionRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function SectionReveal({
  children,
  className,
  delay = 0,
}: SectionRevealProps) {
  const [mounted, setMounted] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    setMounted(true)
  }, [])

  // If not mounted or reduced motion is enabled, render a simple div
  // This ensures the server-side HTML matches the initial client-side render
  if (!mounted || shouldReduceMotion) {
    return (
      <div 
        className={className}
        style={!mounted ? { opacity: 0, transform: "translateY(40px)" } : undefined}
      >
        {children}
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 1.2,
        delay,
        ease: [0.16, 1, 0.3, 1], // expoOut para suavidad extrema
      }}

      className={className}
    >
      {children}
    </motion.div>
  )
}
