"use client"

import { useRef, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useTranslations } from "next-intl"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger)
}

const PHASE_PREVIEW = [
  { num: "01", name: "Primer Contacto",    accent: "text-primary" },
  { num: "02", name: "MVP & Propuesta",    accent: "text-amber-400" },
  { num: "03", name: "Desarrollo",         accent: "text-sky-400" },
  { num: "04", name: "Deploy Final",       accent: "text-emerald-400" },
]

export function ProcessHero() {
  const t = useTranslations("home.process")
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef   = useRef<HTMLHeadingElement>(null)
  const metaRef    = useRef<HTMLDivElement>(null)
  const phasesRef  = useRef<HTMLDivElement>(null)
  const scrollRef  = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const heroY  = useTransform(scrollYProgress, [0, 0.5], [0, -80])
  const heroOp = useTransform(scrollYProgress, [0, 0.4], [1, 0])

  useEffect(() => {
    let splitInstance: InstanceType<typeof SplitText> | null = null

    const ctx = gsap.context(() => {
      if (!titleRef.current) return

      splitInstance = new SplitText(titleRef.current, { type: "chars" })
      gsap.set(splitInstance.chars, { yPercent: 115, opacity: 0, rotationZ: 5 })
      gsap.set(metaRef.current,  { opacity: 0, x: -20 })
      gsap.set(phasesRef.current, { opacity: 0, y: 28 })
      gsap.set(scrollRef.current, { opacity: 0 })

      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.1 })

      tl.to(splitInstance.chars, {
          yPercent: 0,
          opacity: 1,
          rotationZ: 0,
          stagger: 0.028,
          duration: 1.1,
        })
        .to(metaRef.current,   { opacity: 1, x: 0, duration: 0.9 }, "-=0.75")
        .to(phasesRef.current, { opacity: 1, y: 0, duration: 0.9 }, "-=0.65")
        .to(scrollRef.current, { opacity: 1, duration: 0.7 }, "-=0.4")
    }, sectionRef)

    return () => {
      splitInstance?.revert()
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col justify-center overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[300px] bg-primary/5 blur-[120px] pointer-events-none" />

      <motion.div
        style={{ y: heroY, opacity: heroOp }}
        className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 px-5 sm:px-8 md:px-12 lg:px-16 pt-24 md:pt-16 lg:pt-0 pb-20 lg:pb-24"
      >
        {/* Left: heading */}
        <div className="flex flex-col gap-6">
          <div ref={metaRef} className="flex items-center gap-3">
            <span className="w-6 h-px bg-primary shrink-0" />
            <span className="font-poppins text-[9px] tracking-[0.45em] uppercase text-primary font-semibold">
              {t("eyebrow")}
            </span>
          </div>

          <div className="overflow-hidden">
            <h1
              ref={titleRef}
              className="font-title font-medium leading-[0.92] tracking-[-0.04em] uppercase"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}
            >
              <span className="text-white">{t("titlePrefix")}</span>{" "}
              <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                {t("titleAccent")}
              </span>
            </h1>
          </div>

          {/* Scroll hint */}
          <div ref={scrollRef} className="flex items-center gap-3 mt-4">
            <div className="relative w-px h-10 bg-white/[0.07] overflow-hidden">
              <motion.div
                animate={{ y: ["-100%", "200%"] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 w-full h-1/2 bg-primary"
              />
            </div>
            <span className="font-poppins text-[9px] tracking-[0.3em] uppercase text-zinc-700">
              Descubre las fases
            </span>
          </div>
        </div>

        {/* Right: subtitle + phase preview */}
        <div ref={phasesRef} className="flex flex-col gap-8 lg:justify-end lg:items-end lg:pb-1">
          <p className="text-white/55 text-[15px] leading-relaxed max-w-[280px] sm:max-w-[340px] lg:text-right font-sans">
            {t("subtitle")}
          </p>

          {/* Phase strips */}
          <div className="flex flex-col gap-3 lg:items-end">
            {PHASE_PREVIEW.map((phase, i) => (
              <div key={phase.num} className="flex items-center gap-4 group">
                <span className={`font-poppins text-[8px] tracking-[0.4em] uppercase ${phase.accent} opacity-50`}>
                  {phase.num}
                </span>
                <div className="w-px h-3 bg-white/[0.08] group-hover:bg-white/20 transition-colors duration-300" />
                <span className="font-cygrotesk font-bold text-zinc-600 text-sm uppercase tracking-widest group-hover:text-white transition-colors duration-300">
                  {phase.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
