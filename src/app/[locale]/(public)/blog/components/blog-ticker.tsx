"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const ITEMS = [
  "INGENIERÍA", "DISEÑO", "VISIÓN", "PRODUCTO", "FILOSOFÍA",
  "CULTURA", "PROCESO", "ARQUITECTURA", "FUTURO", "ESCALABILIDAD",
]

export function BlogTicker() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Fade in on scroll */
      gsap.from(ref.current, {
        opacity: 0, y: 20, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 90%" },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={ref}
      className="w-full border-t border-b border-white/[0.05] py-4 overflow-hidden"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "max-content",
          animation: "marqueeForward 28s linear infinite",
          willChange: "transform",
        }}
      >
        {[...ITEMS, ...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-5 mx-5 font-mono text-[10px] tracking-[0.3em] uppercase text-white/20 whitespace-nowrap"
          >
            {item}
            <span className="text-[#ff5500] text-[7px]">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
