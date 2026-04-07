"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion, useScroll, useTransform } from "framer-motion"

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger)
}

export function AboutHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const tagRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)

  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 500], [1, 0])
  const yParallax = useTransform(scrollY, [0, 500], [0, -80])
  const yBg = useTransform(scrollY, [0, 700], [0, -200])

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!titleRef.current) return

      const split = new SplitText(titleRef.current, { type: "chars" })

      gsap.set(split.chars, { yPercent: 130, opacity: 0, rotationZ: 6 })
      gsap.set(tagRef.current, { opacity: 0, x: -20 })
      gsap.set(subtitleRef.current, { opacity: 0, y: 30 })
      gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "left center" })
      gsap.set(scrollIndicatorRef.current, { opacity: 0, y: 10 })

      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.2 })

      tl.to(tagRef.current, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power3.out",
      })
        .to(
          split.chars,
          {
            yPercent: 0,
            opacity: 1,
            rotationZ: 0,
            stagger: 0.035,
            duration: 1.1,
            ease: "power4.out",
          },
          "-=0.4"
        )
        .to(
          lineRef.current,
          {
            scaleX: 1,
            duration: 1.2,
            ease: "power4.inOut",
          },
          "-=0.7"
        )
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .to(
          scrollIndicatorRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
          },
          "-=0.4"
        )

      return () => split.revert()
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-start justify-center overflow-hidden px-6 md:px-16 lg:px-24"
    >
      {/* Giant background watermark */}
      <motion.div
        style={{ y: yBg }}
        className="absolute -right-[8vw] top-1/2 -translate-y-1/2 pointer-events-none select-none z-0"
        aria-hidden
      >
        <span className="text-[50vw] font-cygrotesk font-black text-white/[0.018] leading-none uppercase tracking-tighter">
          V
        </span>
      </motion.div>

      {/* Radial glow */}
      <div className="absolute top-1/3 right-1/3 w-[700px] h-[700px] rounded-full bg-primary/8 blur-[200px] pointer-events-none z-0" />

      <motion.div
        style={{ y: yParallax, opacity }}
        className="relative z-10 w-full max-w-7xl"
      >
        {/* Eyebrow tag */}
        <div ref={tagRef} className="mb-8 flex items-center gap-4">
          <span className="w-8 h-px bg-primary shrink-0" />
          <span className="text-primary font-poppins text-[10px] tracking-[0.45em] uppercase font-semibold">
            Lima, Perú · Est. 2023
          </span>
        </div>

        {/* Main title — overflow-hidden clips the reveal */}
        <div className="overflow-hidden">
          <h1
            ref={titleRef}
            className="text-[20vw] md:text-[18vw] font-cygrotesk font-black text-white leading-[0.85] tracking-tighter uppercase"
          >
            Velion
          </h1>
        </div>

        {/* Horizontal rule that draws in */}
        <div ref={lineRef} className="mt-8 h-px w-full bg-white/[0.08]" />

        {/* Bottom row: subtitle + scroll indicator */}
        <div className="mt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <p
            ref={subtitleRef}
            className="text-zinc-400 font-neue-haas text-lg md:text-xl max-w-xl leading-relaxed"
          >
            Cuatro personas. Una obsesión compartida:{" "}
            <span className="text-white font-medium">
              construir el mejor producto digital que hayas visto.
            </span>
          </p>

          {/* Scroll indicator */}
          <div
            ref={scrollIndicatorRef}
            className="flex items-center gap-3 self-end md:self-auto"
          >
            <span className="text-zinc-600 text-[9px] font-poppins tracking-[0.35em] uppercase">
              Scroll
            </span>
            <div className="flex flex-col items-center gap-[3px]">
              {[0, 150, 300].map((delay) => (
                <div
                  key={delay}
                  className="w-[5px] h-[5px] rounded-full bg-primary animate-bounce"
                  style={{
                    animationDelay: `${delay}ms`,
                    opacity: 1 - delay / 500,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
