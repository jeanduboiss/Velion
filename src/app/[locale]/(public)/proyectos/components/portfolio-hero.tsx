"use client"

import { useRef, useEffect } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion"
import Image from "next/image"
import { useTranslations } from "next-intl"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { projects } from "@/data/projects"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

/* ─── CSS marquee ticker ─── */
function Ticker() {
  const ITEMS = [
    "PORTFOLIO", "INGENIERÍA", "DISEÑO", "ESCALABILIDAD",
    "PRODUCTO DIGITAL", "RESULTADOS REALES",
  ]
  return (
    <div
      className="overflow-hidden w-full border-t border-b border-white/[0.05] py-3"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "max-content",
          animation: "marqueeForward 30s linear infinite",
          willChange: "transform",
        }}
      >
        {[...ITEMS, ...ITEMS, ...ITEMS].map((t, i) => (
          <span key={i} className="inline-flex items-center gap-4 mx-4 font-mono text-[10px] tracking-[0.28em] uppercase text-white/20 whitespace-nowrap">
            {t}
            <span className="text-[#ff5500] text-[7px]">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ─── Card for 3D grid ─── */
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
        width: "clamp(300px, 28vw, 440px)",
        height: "clamp(200px, 20vw, 290px)",
        flexShrink: 0,
      }}
      whileHover={{ y: -10, scale: 1.025 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.07]"
    >
      <Image
        src={project.image}
        alt={project.title}
        fill
        className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-75"
        sizes="440px"
      />
      {/* Permanent bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      {/* Hover darkening */}
      <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Category badge */}
      <div className="absolute top-4 left-4">
        <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/60 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/[0.07]">
          {project.category}
        </span>
      </div>

      {/* Bottom info — slides up on hover */}
      <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
        <p className="font-title font-medium text-white text-base tracking-[-0.03em] leading-tight">
          {project.title}
        </p>
        <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#ff5500] mt-1">
          {project.category}
        </p>
      </div>

      {/* Hover ring */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/0 group-hover:ring-white/[0.12] transition-all duration-300" />
    </motion.div>
  )
}

/* ─── Hero export ─── */
export function PortfolioHero() {
  const t = useTranslations("ProjectsPage.hero")
  const ref = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })

  const sp = { stiffness: 200, damping: 28 }
  const txFwd  = useSpring(useTransform(scrollYProgress, [0, 1], [0, 600]), sp)
  const txRev  = useSpring(useTransform(scrollYProgress, [0, 1], [0, -600]), sp)
  const rX     = useSpring(useTransform(scrollYProgress, [0, 0.25], [18, 0]), sp)
  const rZ     = useSpring(useTransform(scrollYProgress, [0, 0.25], [20, 0]), sp)
  const tY     = useSpring(useTransform(scrollYProgress, [0, 0.25], [-520, 40]), sp)
  const op     = useSpring(useTransform(scrollYProgress, [0, 0.2], [0.15, 1]), sp)

  const heroY  = useTransform(scrollYProgress, [0, 0.45], [0, -80])
  const heroOp = useTransform(scrollYProgress, [0, 0.38], [1, 0])

  const tripled = [...projects, ...projects, ...projects]
  const row1 = tripled.slice(0, 6)
  const row2 = tripled.slice(3, 9)

  /* GSAP: staggered text reveal on load */
  useEffect(() => {
    const el = headingRef.current
    if (!el) return
    const lines = el.querySelectorAll(".line-in")
    gsap.set(lines, { y: 50, opacity: 0 })
    gsap.to(lines, { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power3.out", delay: 0.1 })
  }, [])

  return (
    <section
      ref={ref}
      className="relative min-h-[230vh] pt-28 overflow-hidden antialiased [perspective:1100px] [transform-style:preserve-3d]"
    >
      {/* ── Header text ── */}
      <motion.div
        style={{ y: heroY, opacity: heroOp }}
        className="relative z-20 px-5 sm:px-8 md:px-12 lg:px-16 mb-10"
      >
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-5">
          <span className="block w-5 h-px bg-[#ff5500]" />
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#ff5500]">
            {t("eyebrow")}
          </span>
        </div>

        {/* H1 */}
        <h1 ref={headingRef} className="overflow-hidden">
          <span
            className="line-in block font-title font-medium tracking-[-0.04em] text-white leading-[0.92]"
            style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}
          >
            {t("title")}
          </span>
          <em
            className="line-in block font-serif not-italic italic font-normal text-white/90 leading-[0.92]"
            style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}
          >
            {t("titleAccent")}
          </em>
        </h1>

        {/* Subtitle */}
        <p className="line-in mt-5 font-sans text-white/55 text-[15px] leading-relaxed max-w-[300px]">
          {t("subtitle")}{" "}
          <span className="text-white/80">{t("subtitleHighlight")}</span>
        </p>

        {/* Stats row */}
        <div className="line-in flex flex-wrap gap-10 mt-12">
          {[
            { v: "3+",   k: t("stats.projects") },
            { v: "100%", k: t("stats.satisfaction") },
            { v: "2+",   k: t("stats.years") },
          ].map(({ v, k }) => (
            <div key={k} className="flex flex-col gap-1">
              <span
                className="font-title font-medium text-white tracking-[-0.04em] leading-none"
                style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)" }}
              >
                {v}
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/30">{k}</span>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="line-in flex items-center gap-3 mt-10">
          <div className="relative w-px h-10 bg-white/[0.07] overflow-hidden">
            <motion.div
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 w-full h-1/2 bg-[#ff5500]"
            />
          </div>
          <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-white/25">
            {t("scrollCta")}
          </span>
        </div>
      </motion.div>

      {/* ── 3D card grid ── */}
      <motion.div
        style={{ rotateX: rX, rotateZ: rZ, translateY: tY, opacity: op }}
        className="relative z-10"
      >
        {/* Row 1 — drifts right on scroll, starts slightly left of center */}
        <motion.div className="flex flex-row-reverse items-stretch gap-5 mb-5 justify-center">
          {row1.map((p, i) => <GridCard key={`r1-${i}`} project={p} tx={txFwd} />)}
        </motion.div>
        {/* Row 2 — drifts left on scroll, starts slightly right of center */}
        <motion.div className="flex flex-row items-stretch gap-5 justify-center">
          {row2.map((p, i) => <GridCard key={`r2-${i}`} project={p} tx={txRev} />)}
        </motion.div>
      </motion.div>

      {/* ── Ticker ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <Ticker />
      </div>
    </section>
  )
}
