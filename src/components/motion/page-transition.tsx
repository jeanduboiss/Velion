"use client"

import { useEffect, useLayoutEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import gsap from "gsap"

export function PageTransition({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  // GSAP toma ownership del opacity desde el inicio — React no setea inline style
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.set(el, { autoAlpha: 0 })
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.killTweensOf(el)
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 20 },
      { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out", clearProps: "all" }
    )
  }, [pathname])

  // Sin style={{ opacity: 0 }} — GSAP es el dueño del opacity, no React
  return (
    <div ref={ref} className="h-full">
      {children}
    </div>
  )
}
