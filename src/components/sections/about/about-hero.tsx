"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTranslations } from "next-intl"

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger)
}

export function AboutHero() {
  const t = useTranslations("About.hero")
  const sectionRef = useRef<HTMLElement>(null)
  const gridBgRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!titleRef.current) return

      const split = new SplitText(titleRef.current, { type: "words" })

      // Initial states — clip-path reveal on the whole section
      gsap.set(sectionRef.current, {
        clipPath: "inset(12% round 40px)",
      })
      gsap.set(badgeRef.current, { opacity: 0, y: 20, scale: 0.9 })
      gsap.set(split.words, { yPercent: 110, opacity: 0 })
      gsap.set(subtitleRef.current, { opacity: 0, y: 25 })
      gsap.set(scrollRef.current, { opacity: 0, y: 10 })
      gsap.set(glowRef.current, { opacity: 0, scale: 0.6 })
      gsap.set(gridBgRef.current, { opacity: 0 })

      // Entrance timeline
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.1 })

      // Clip-path opens first — cinematic reveal
      tl.to(sectionRef.current, {
        clipPath: "inset(0% round 0px)",
        duration: 1.6,
        ease: "power4.inOut",
      }, 0)

      // Grid + glow fade in (overlaps with clip-path)
      .to(gridBgRef.current, {
        opacity: 1, duration: 1.5, ease: "power2.inOut",
      }, 0.3)
      .to(glowRef.current, {
        opacity: 1, scale: 1, duration: 2, ease: "power3.out",
      }, 0.3)

      // Badge drops in
      .to(badgeRef.current, {
        opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power4.out",
      }, 0.6)

      // Title words reveal from below
      .to(split.words, {
        yPercent: 0, opacity: 1,
        stagger: 0.08, duration: 1.2, ease: "power4.out",
      }, 0.7)

      // Subtitle fades in
      .to(subtitleRef.current, {
        opacity: 1, y: 0, duration: 1, ease: "power3.out",
      }, 1.0)

      // Scroll indicator
      .to(scrollRef.current, {
        opacity: 1, y: 0, duration: 0.7, ease: "power2.out",
      }, 1.3)

      return () => split.revert()
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about-hero"
      ref={sectionRef}
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: "70vh" }}
    >
      {/* ── Subtle radial background ── */}
      <div
        ref={gridBgRef}
        className="absolute inset-0 z-0"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 45%, rgba(255,255,255,0.015) 0%, transparent 100%)",
        }}
      />

      {/* ── Top glow ── */}
      <div
        ref={glowRef}
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[800px] h-[500px] z-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(194,33,15,0.08) 0%, rgba(232,113,33,0.04) 40%, transparent 70%)",
        }}
      />

      {/* ── Content ── */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center text-center px-5 sm:px-8 max-w-4xl mx-auto"
      >
        {/* Badge */}
        <div
          ref={badgeRef}
          className="mb-8 md:mb-10 px-5 py-2 rounded-full border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm"
        >
          <span className="font-poppins text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-white/50 font-medium">
            {t("tag")}
          </span>
        </div>

        {/* Title */}
        <div className="overflow-hidden mb-7 md:mb-9">
          <h1
            ref={titleRef}
            className="font-cygrotesk font-medium leading-[1.05] tracking-[-0.04em] text-white"
            style={{ fontSize: "clamp(2rem, 5vw, 4.2rem)" }}
          >
            <span className="block">{t("statementLine1")}</span>
            <span className="block">{t("statementLine2")}</span>
          </h1>
        </div>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-neue-haas text-white/40 text-sm md:text-base leading-relaxed max-w-xl"
        >
          {t("subtitle")}
        </p>

        {/* Scroll indicator */}
        <div ref={scrollRef} className="mt-14 md:mt-20">
          <div className="flex flex-col items-center gap-2">
            <span className="font-poppins text-[8px] tracking-[0.4em] uppercase text-white/20 font-medium">
              {t("scroll")}
            </span>
            <div className="w-px h-10 bg-white/[0.06] relative overflow-hidden">
              <div
                className="absolute top-0 left-0 w-full bg-primary/40"
                style={{
                  height: "40%",
                  animation: "scrollPulse 1.8s ease-in-out infinite",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll pulse keyframe */}
      <style jsx>{`
        @keyframes scrollPulse {
          0% { transform: translateY(-100%); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: translateY(250%); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
        }
      `}</style>
    </section>
  )
}
