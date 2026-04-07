"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const ROW_A = ["INGENIERÍA", "DISEÑO", "VISIÓN", "PRODUCTO", "FILOSOFÍA", "ARQUITECTURA"]
const ROW_B = ["PROCESO", "CULTURA", "ESCALABILIDAD", "FUTURO", "CÓDIGO", "IDENTIDAD"]

function TickerRow({
  items,
  direction = "forward",
  speed = 32,
  dim = false,
}: {
  items: string[]
  direction?: "forward" | "reverse"
  speed?: number
  dim?: boolean
}) {
  const tripled = [...items, ...items, ...items]

  return (
    <div
      className="w-full overflow-hidden"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "max-content",
          animation: `${direction === "forward" ? "marqueeForward" : "marqueeReverse"} ${speed}s linear infinite`,
          willChange: "transform",
        }}
      >
        {tripled.map((item, i) => (
          <span
            key={i}
            className={`inline-flex items-center gap-5 mx-6 font-poppins text-[9px] tracking-[0.38em] uppercase whitespace-nowrap ${
              dim ? "text-white/[0.12]" : "text-white/[0.22]"
            }`}
          >
            {item}
            <span className={`text-[6px] ${dim ? "text-white/20" : "text-primary/60"}`}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function BlogTicker() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        opacity: 0,
        y: 16,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 92%",
          toggleActions: "play none none reverse",
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={ref}
      className="w-full border-t border-b border-white/[0.05] py-3 flex flex-col gap-2.5 overflow-hidden"
    >
      <TickerRow items={ROW_A} direction="forward" speed={30} />
      <TickerRow items={ROW_B} direction="reverse" speed={38} dim />
    </div>
  )
}
