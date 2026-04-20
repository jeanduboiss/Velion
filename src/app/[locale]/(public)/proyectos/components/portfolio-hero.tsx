"use client"

import { useRef, useEffect } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion"
import Image from "next/image"
import { useTranslations } from "next-intl"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TypingAnimation } from "@/components/ui/typing-animation"
import { projects } from "@/data/projects"

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, ScrollTrigger)
}

/* ─── Single card in the 3D grid ─── */
function GridCard({
  project,
  tx,
}: {
  project: (typeof projects)[0]
  tx: ReturnType<typeof useSpring>
}) {
  return (
    <motion.div
      style={{
        x: tx,
        width: "clamp(280px, 26vw, 420px)",
        height: "clamp(190px, 18vw, 270px)",
        flexShrink: 0,
      }}
      whileHover={{ y: -10, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 340, damping: 24 }}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.07]"
    >
      <Image
        src={project.image}
        alt={project.title}
        fill
        className="object-cover transition-all duration-600 group-hover:scale-105 group-hover:brightness-70"
        sizes="420px"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Category */}
      <div className="absolute top-4 left-4">
        <span className="font-poppins text-[8px] tracking-[0.3em] uppercase text-white/60 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/[0.07]">
          {project.category}
        </span>
      </div>

      {/* Hover info */}
      <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="font-cygrotesk font-bold text-white text-base tracking-tight leading-tight">
          {project.title}
        </p>
        {project.metrics && (
          <p className="font-poppins text-[9px] tracking-[0.2em] uppercase text-primary mt-1">
            {project.metrics.value} {project.metrics.label}
          </p>
        )}
      </div>

      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/0 group-hover:ring-white/[0.1] transition-all duration-300" />
    </motion.div>
  )
}

/* ─── Hero ─── */
export function PortfolioHero({ 
  namespace = "ProjectsPage.hero" 
}: { 
  namespace?: string 
}) {
  const t = useTranslations(namespace as "ProjectsPage.hero")
  const sectionRef = useRef<HTMLElement>(null)
  const metaRef    = useRef<HTMLDivElement>(null)
  const statsRef   = useRef<HTMLDivElement>(null)
  const scrollRef  = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const heroY   = useTransform(scrollYProgress, [0, 0.44], [0, -40])
  const heroOp  = useTransform(scrollYProgress, [0, 0.36], [1, 0])

  // Carrusel infinito: duplicamos los proyectos para un bucle fluido
  const carouselProjects = [...projects, ...projects, ...projects, ...projects]
  const row1 = carouselProjects.slice(0, 8)
  const row2 = carouselProjects.slice(4, 12)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(metaRef.current, { opacity: 0, x: -20 })
      gsap.set(statsRef.current, { opacity: 0, y: 24 })
      gsap.set(scrollRef.current, { opacity: 0 })

      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.1 })

      tl.to(metaRef.current,  { opacity: 1, x: 0, duration: 0.9 })
        .to(statsRef.current, { opacity: 1, y: 0, duration: 0.9 }, "-=0.6")
        .to(scrollRef.current, { opacity: 1, duration: 0.7 }, "-=0.4")
    }, sectionRef)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[90vh] flex flex-col pt-48 pb-20 overflow-hidden antialiased [perspective:1100px] [transform-style:preserve-3d]"
    >
      {/* ── 3D carrusel background (Estatico con Blur Atmosférico) ── */}
      <motion.div
        style={{ 
          rotateX: 15, 
          rotateZ: 10, 
          opacity: 0.4, 
          translateY: -20,
          filter: "blur(8px) brightness(0.7)"
        }}
        className="absolute top-0 left-0 right-0 z-0 pointer-events-none"
      >
        {/* Row 1: Left to Right */}
        <motion.div 
          animate={{ x: ["-25%", "0%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="flex flex-row-reverse items-stretch gap-5 mb-5 w-fit"
        >
          {row1.map((p, i) => (
            <div key={`r1-${i}`} className="flex-shrink-0">
              <div
                style={{
                  width: "clamp(280px, 26vw, 420px)",
                  height: "clamp(190px, 18vw, 270px)",
                }}
                className="relative overflow-hidden rounded-2xl border border-white/[0.07]"
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover brightness-50"
                  sizes="420px"
                />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Row 2: Right to Left */}
        <motion.div 
          animate={{ x: ["0%", "-25%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex flex-row items-stretch gap-5 w-fit"
        >
          {row2.map((p, i) => (
            <div key={`r2-${i}`} className="flex-shrink-0">
              <div
                style={{
                  width: "clamp(280px, 26vw, 420px)",
                  height: "clamp(190px, 18vw, 270px)",
                }}
                className="relative overflow-hidden rounded-2xl border border-white/[0.07]"
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover brightness-50"
                  sizes="420px"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Header ── */}
      <motion.div
        style={{ y: heroY, opacity: heroOp }}
        className="relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 px-5 sm:px-8 md:px-12 lg:px-16 pb-20 lg:pb-24"
      >
        {/* Left: heading */}
        <div className="flex flex-col gap-6">
          <div ref={metaRef} className="flex items-center gap-3">
            <span className="w-6 h-px bg-primary shrink-0" />
            <span className="font-poppins text-[9px] tracking-[0.45em] uppercase text-primary font-semibold">
              {t("eyebrow")}
            </span>
          </div>

          <h1
            className="font-title font-medium leading-[0.92] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}
          >
            <TypingAnimation
              as="span"
              className="block font-title font-medium leading-[0.92] tracking-[-0.04em] text-white"
              duration={60} delay={600} showCursor={false} startOnView={false}
            >
              {t("headlineLine1")}
            </TypingAnimation>
            <TypingAnimation
              as="span"
              className="block font-title font-medium leading-[0.92] tracking-[-0.04em] font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent"
              duration={60}
              delay={600 + (t("headlineLine1")?.length || 0) * 60}
              showCursor={false} startOnView={false}
            >
              {t("headlineLine2")}
            </TypingAnimation>
            <TypingAnimation
              as="span"
              className="block font-title font-medium leading-[0.92] tracking-[-0.04em] font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent"
              duration={60}
              delay={600 + ((t("headlineLine1")?.length || 0) + (t("headlineLine2")?.length || 0)) * 60}
              showCursor={true} cursorStyle="line" startOnView={false}
            >
              {t("headlineLine3")}
            </TypingAnimation>
          </h1>

          {/* Scroll hint */}
          <div ref={scrollRef} className="flex items-center gap-3 mt-4">
            <div className="relative w-px h-10 bg-white/[0.07] overflow-hidden">
              <motion.div
                animate={{ y: ["-100%", "200%"] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 w-full h-1/2 bg-primary"
              />
            </div>
            <span className="font-poppins text-[9px] tracking-[0.3em] uppercase text-white">
              {t("scrollCta")}
            </span>
          </div>
        </div>

        {/* Right: Description + stats */}
        <div ref={statsRef} className="flex flex-col gap-8 lg:justify-end lg:items-end lg:pb-1">
          <p className="text-white/55 text-[15px] leading-relaxed max-w-[280px] sm:max-w-[340px] lg:text-right font-sans">
            {t("subtitle")}{" "}
            <span className="text-white/80">{t("subtitleHighlight")}</span>
          </p>

          <div className="flex items-center gap-10">
            {[
              { v: `${projects.length}+`,  k: t("stats.projects") },
              { v: "100%", k: t("stats.satisfaction") },
              { v: "2+",   k: t("stats.years") },
            ].map(({ v, k }) => (
              <div key={k} className="flex flex-col gap-0.5 lg:items-end">
                <span
                  className="font-cygrotesk font-black text-white tracking-tighter leading-none"
                  style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}
                >
                  {v}
                </span>
                <span className="font-poppins text-[9px] tracking-[0.25em] uppercase text-zinc-600">{k}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
