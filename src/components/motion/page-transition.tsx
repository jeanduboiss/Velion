"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import gsap from "gsap"

export function PageTransition({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.killTweensOf(el)
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 20 },
      { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out", clearProps: "transform" }
    )
  }, [pathname])

  return (
    <div ref={ref} style={{ opacity: 0 }} className="h-full">
      {children}
    </div>
  )
}
