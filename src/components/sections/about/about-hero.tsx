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
      className="relative flex flex-col justify-center overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* Giant background watermark */}
      <motion.div
        style={{ y: yBg }}
        className="absolute -right-[8vw] top-1/2 -translate-y-1/2 pointer-events-none select-none z-0"
        aria-hidden
      >
        <span className="text-[50vw] font-title font-black text-white/[0.018] leading-none uppercase tracking-tighter">
          V
        </span>
      </motion.div>

      {/* Grid: headline left · subheadline right */}
      <motion.div
        style={{ y: yParallax, opacity }}
        className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 px-5 sm:px-8 md:px-12 lg:px-16 pt-24 md:pt-16 lg:pt-0 pb-20 lg:pb-24"
      >
        {/* Left: heading */}
        <div className="flex flex-col gap-6">
          <div ref={tagRef} className="flex items-center gap-3">
            <span className="w-6 h-px bg-primary shrink-0" />
            <span className="font-poppins text-[9px] tracking-[0.45em] uppercase text-primary font-semibold">
              Sobre Nosotros
            </span>
          </div>
          
          <div className="overflow-hidden">
            <h1
              ref={titleRef}
              className="font-title font-medium leading-[0.92] tracking-[-0.04em] uppercase"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}
            >
              <span className="text-white">Sobre</span>{" "}
              <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                Velion
              </span>
            </h1>
          </div>
          
          <div ref={lineRef} className="h-px w-full bg-white/[0.08]" />
        </div>

        {/* Right: subheadline */}
        <div className="flex flex-col gap-8 lg:justify-end lg:items-end lg:pb-1">
          <p
            ref={subtitleRef}
            className="text-white/55 text-[15px] leading-relaxed max-w-[280px] sm:max-w-[340px] lg:text-right font-sans"
          >
            Cuatro personas. Una obsesión compartida:{" "}
            <span className="text-white/80">
              construir el mejor producto digital que hayas visto.
            </span>
          </p>

          {/* Scroll indicator */}
          <div
            ref={scrollIndicatorRef}
            className="flex items-center gap-3"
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
