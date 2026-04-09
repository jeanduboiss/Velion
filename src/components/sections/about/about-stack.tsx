"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Link from "next/link"
import { useLocale } from "next-intl"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

/* ─── Icon sources (same CDNs as tech-stack.tsx in home) ─── */

const CDN = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons"
const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons"

type StackItem = { name: string; src: string; color?: string; useImg?: boolean }

const STACK_ITEMS: StackItem[] = [
  { name: "TypeScript",  src: `${DEV}/typescript/typescript-original.svg`, useImg: true },
  { name: "GitHub",      src: `${CDN}/github.svg`, color: "#FFFFFF" },
  { name: "React",       src: `${DEV}/react/react-original.svg`, useImg: true },
  { name: "Supabase",    src: `${DEV}/supabase/supabase-original.svg`, useImg: true },
  { name: "Next.js",     src: `${CDN}/nextdotjs.svg`, color: "#FFFFFF" },
  { name: "Tailwind",    src: `${CDN}/tailwindcss.svg`, color: "#06B6D4" },
  { name: "Node.js",     src: `${DEV}/nodejs/nodejs-original.svg`, useImg: true },
  { name: "Figma",       src: `${DEV}/figma/figma-original.svg`, useImg: true },
  { name: "Stripe",      src: `${CDN}/stripe.svg`, color: "#635BFF" },
]

/* ─── Arc layout: extracted from antimetal.com via Chrome DevTools ─── */
/* leftVw = % of viewport width, topPx = px relative to H2 top */
/* Sizes grow toward center-right (120px), shrink at edges (80px) */

/* Arc: right side unchanged from what was working,
   left side open with fade toward text */

const ARC_LAYOUT = [
  { leftVw: 30.0, topPx: -200, size: 90 },    // top-left — fading
  { leftVw: 42.0, topPx: -240, size: 95 },    // top — fading
  { leftVw: 55.0, topPx: -220, size: 110 },
  { leftVw: 65.0, topPx: -140, size: 120 },
  { leftVw: 69.0, topPx: 0,    size: 136 },   // center = largest
  { leftVw: 65.0, topPx: 140,  size: 120 },
  { leftVw: 55.0, topPx: 250,  size: 110 },
  { leftVw: 42.0, topPx: 300,  size: 95 },    // bottom — fading
  { leftVw: 30.0, topPx: 280,  size: 90 },    // bottom-left — fading
]

// Opacity: first 2 and last 2 fade out
function getOpacity(i: number, total: number): number {
  if (i === 0 || i === total - 1) return 0.15
  if (i === 1 || i === total - 2) return 0.4
  return 1
}

/* ─── Icon renderer ─── */

function StackIcon({ item, size }: { item: StackItem; size: number }) {
  const iconSize = Math.round(size * 0.55)
  if (item.useImg) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={item.src} alt={item.name} width={iconSize} height={iconSize} className="object-contain" loading="lazy" />
    )
  }
  return (
    <div style={{
      width: iconSize, height: iconSize,
      WebkitMaskImage: `url(${item.src})`, WebkitMaskSize: "contain", WebkitMaskRepeat: "no-repeat", WebkitMaskPosition: "center",
      maskImage: `url(${item.src})`, maskSize: "contain", maskRepeat: "no-repeat", maskPosition: "center",
      backgroundColor: item.color || "#fff",
    }} />
  )
}

/* ─── Status items ─── */

const STATUS_ITEMS = [
  "Next.js 15 App Router",
  "Supabase Auth + PostgreSQL",
  "Prisma v7 ORM",
  "Tailwind CSS + shadcn/ui",
  "GSAP + Framer Motion",
  "Stripe Payments",
]

/* ─── Component ─── */

export function AboutStack() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const locale = useLocale()

  useGSAP(() => {
    if (!sectionRef.current) return

    const mm = gsap.matchMedia()

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const circles = Array.from(sectionRef.current!.querySelectorAll(".stack-circle")) as HTMLElement[]
      const intervals: ReturnType<typeof setInterval>[] = []

      // Initial entrance
      circles.forEach((circle, i) => {
        const target = parseFloat(circle.dataset.opacity || "1")
        gsap.fromTo(circle,
          { opacity: 0, scale: 0.5 },
          {
            opacity: target, scale: 1, duration: 0.7, delay: i * 0.04, ease: "back.out(1.5)",
            scrollTrigger: { trigger: sectionRef.current, start: "top 55%", toggleActions: "play none none none" },
          }
        )
      })

      // Logo entrance
      const logo = sectionRef.current!.querySelector(".stack-logo")
      if (logo) {
        gsap.fromTo(logo, { opacity: 0, scale: 0.5 }, {
          opacity: 1, scale: 1, duration: 1, ease: "elastic.out(1, 0.5)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 55%", toggleActions: "play none none none" },
        })
      }

      // Text entrance
      gsap.fromTo(".stack-text", { opacity: 0, x: -40 }, {
        opacity: 1, x: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 55%", toggleActions: "play none none none" },
      })

      // Orbital carousel: every 3s, all circles shift one position in the arc
      let offset = 0
      const totalPositions = ARC_LAYOUT.length

      const rotateCarousel = () => {
        offset = (offset + 1) % totalPositions

        circles.forEach((circle, i) => {
          const prevIdx = (i + offset - 1 + totalPositions) % totalPositions
          const targetIdx = (i + offset) % totalPositions
          const pos = ARC_LAYOUT[targetIdx]
          const opacity = getOpacity(targetIdx, totalPositions)

          // If crossing from last to first (or first to last), fade out then reposition
          const crossingGap = (prevIdx === totalPositions - 1 && targetIdx === 0) ||
                              (prevIdx === 0 && targetIdx === totalPositions - 1)

          if (crossingGap) {
            // Fade out, teleport, fade in
            gsap.to(circle, {
              opacity: 0, scale: 0.5, duration: 0.4, ease: "power2.in",
              onComplete: () => {
                gsap.set(circle, {
                  left: `${pos.leftVw}vw`,
                  top: `calc(50% + ${pos.topPx}px)`,
                  width: pos.size,
                  height: pos.size,
                })
                gsap.to(circle, {
                  opacity, scale: 1, duration: 0.6, ease: "power2.out",
                })
              }
            })
          } else {
            gsap.to(circle, {
              left: `${pos.leftVw}vw`,
              top: `calc(50% + ${pos.topPx}px)`,
              width: pos.size,
              height: pos.size,
              opacity,
              duration: 1,
              ease: "power2.inOut",
            })
          }
        })
      }

      const carouselInterval = setInterval(rotateCarousel, 3000)
      intervals.push(carouselInterval)

      // Status cycling
      if (statusRef.current) {
        const items = statusRef.current.querySelectorAll(".status-item")
        if (items.length > 1) {
          let cur = 0
          gsap.set(items, { opacity: 0, y: 8 })
          gsap.set(items[0], { opacity: 1, y: 0 })
          const cycle = () => {
            const prev = cur; cur = (cur + 1) % items.length
            gsap.to(items[prev], { opacity: 0, y: -8, duration: 0.3 })
            gsap.fromTo(items[cur], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, delay: 0.15 })
          }
          const statusInterval = setInterval(cycle, 3000)
          intervals.push(statusInterval)
        }
      }

      return () => intervals.forEach(clearInterval)
    })

    mm.add("(prefers-reduced-motion: reduce)", () => {
      const circles = sectionRef.current!.querySelectorAll(".stack-circle")
      circles.forEach(c => {
        gsap.set(c, { opacity: parseFloat((c as HTMLElement).dataset.opacity || "1"), scale: 1 })
      })
      gsap.set(".stack-text, .stack-logo", { opacity: 1, x: 0, scale: 1 })
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="relative py-40 md:py-56 px-5 sm:px-8 md:px-12 lg:px-16 bg-transparent overflow-visible">
      <div className="mx-auto max-w-7xl relative">
        {/* Text — left 30% (same as antimetal) */}
        <div className="stack-text relative z-10 max-w-[30vw] min-w-[300px]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-5 h-[1px] bg-[#ff5500]" />
            <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
              Stack Tecnológico
            </span>
          </div>

          <h2 ref={headingRef} className="font-title text-white leading-tight tracking-tight mb-8" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
            Conecta tu{" "}
            <span className="font-serif italic bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
              stack
            </span>
          </h2>

          <p className="font-sans text-base md:text-lg text-white/45 leading-relaxed mb-10">
            Frameworks modernos, bases de datos en la nube, herramientas de diseño y pagos integrados. Construimos con lo mejor del ecosistema.
          </p>

          <Link
            href={`/${locale}/servicios`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#ff5500]/30 text-[#ff5500] text-sm font-medium hover:bg-[#ff5500]/10 transition-colors"
          >
            Ver servicios
          </Link>

          <div ref={statusRef} className="mt-12 relative h-6">
            {STATUS_ITEMS.map((item, i) => (
              <div key={i} className="status-item absolute inset-0 flex items-center gap-2.5">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-40" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-[13px] text-white/35 font-sans">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Arc circles — positioned with vw units relative to viewport (desktop only) */}
        <div className="hidden lg:block">
          {/* Velion logo at center of arc */}
          <div
            className="stack-logo absolute rounded-full border border-[#ff5500]/25 bg-[#ff5500]/[0.08] flex items-center justify-center z-10"
            style={{ left: "50vw", top: "50%", transform: "translate(-50%, -50%)", width: 136, height: 136 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logos/Velion-03.svg" alt="Velion" className="w-20 h-20 brightness-0 invert" />
          </div>

          {ARC_LAYOUT.map((pos, i) => {
            const item = STACK_ITEMS[i]
            const opacity = getOpacity(i, ARC_LAYOUT.length)
            return (
              <div
                key={i}
                className="stack-circle absolute"
                data-opacity={opacity}
                style={{
                  left: `${pos.leftVw}vw`,
                  top: `calc(50% + ${pos.topPx}px)`,
                  width: pos.size,
                  height: pos.size,
                  transform: `translate(-50%, -50%)`,
                }}
              >
                <div className="w-full h-full rounded-full border border-white/[0.1] bg-white/[0.04] flex items-center justify-center transition-all duration-300 hover:border-[#ff5500]/30 hover:bg-white/[0.07]">
                  <StackIcon item={item} size={pos.size} />
                </div>
              </div>
            )
          })}
        </div>

        {/* Tablet: grid */}
        <div className="hidden md:grid lg:hidden grid-cols-5 gap-6 mt-16">
          {STACK_ITEMS.slice(0, 10).map((item) => (
            <div key={item.name} className="stack-circle flex flex-col items-center gap-3">
              <div className="w-20 h-20 rounded-full border border-white/[0.1] bg-white/[0.04] flex items-center justify-center">
                <StackIcon item={item} size={80} />
              </div>
              <span className="text-[11px] text-white/40 font-poppins">{item.name}</span>
            </div>
          ))}
        </div>

        {/* Mobile: horizontal scroll */}
        <div className="flex gap-5 overflow-x-auto pb-4 md:hidden mt-12 -mx-5 px-5" style={{ scrollbarWidth: "none" }}>
          {STACK_ITEMS.slice(0, 8).map((item) => (
            <div key={item.name} className="stack-circle shrink-0 flex flex-col items-center gap-2.5">
              <div className="rounded-full border border-white/[0.1] bg-white/[0.04] flex items-center justify-center" style={{ width: 72, height: 72 }}>
                <StackIcon item={item} size={72} />
              </div>
              <span className="text-[11px] text-white/40 font-poppins whitespace-nowrap">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
