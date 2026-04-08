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
export function PortfolioHero() {
  const t = useTranslations("ProjectsPage.hero")
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef   = useRef<HTMLHeadingElement>(null)
  const metaRef    = useRef<HTMLDivElement>(null)
  const statsRef   = useRef<HTMLDivElement>(null)
  const scrollRef  = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const sp      = { stiffness: 200, damping: 28 }
  const txFwd   = useSpring(useTransform(scrollYProgress, [0, 1], [0,  560]), sp)
  const txRev   = useSpring(useTransform(scrollYProgress, [0, 1], [0, -560]), sp)
  const rX      = useSpring(useTransform(scrollYProgress, [0, 0.22], [16, 0]), sp)
  const rZ      = useSpring(useTransform(scrollYProgress, [0, 0.22], [18, 0]), sp)
  const tY      = useSpring(useTransform(scrollYProgress, [0, 0.22], [-480, 40]), sp)
  const gridOp  = useSpring(useTransform(scrollYProgress, [0, 0.18], [0.12, 1]), sp)
  const heroY   = useTransform(scrollYProgress, [0, 0.44], [0, -70])
  const heroOp  = useTransform(scrollYProgress, [0, 0.36], [1, 0])

  const tripled = [...projects, ...projects, ...projects]
  const row1 = tripled.slice(0, 6)
  const row2 = tripled.slice(3, 9)

  useEffect(() => {
    let splitInstance: InstanceType<typeof SplitText> | null = null

    const ctx = gsap.context(() => {
      if (!titleRef.current) return

      splitInstance = new SplitText(titleRef.current, { type: "chars" })

      gsap.set(splitInstance.chars, { yPercent: 115, opacity: 0, rotationZ: 5 })
      gsap.set(metaRef.current, { opacity: 0, x: -20 })
      gsap.set(statsRef.current, { opacity: 0, y: 24 })
      gsap.set(scrollRef.current, { opacity: 0 })

      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.1 })

      tl.to(splitInstance.chars, {
          yPercent: 0,
          opacity: 1,
          rotationZ: 0,
          stagger: 0.025,
          duration: 1.1,
        })
        .to(metaRef.current,  { opacity: 1, x: 0, duration: 0.9 }, "-=0.7")
        .to(statsRef.current, { opacity: 1, y: 0, duration: 0.9 }, "-=0.6")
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
      className="relative min-h-[220vh] flex flex-col pt-24 overflow-hidden antialiased [perspective:1100px] [transform-style:preserve-3d]"
    >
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

          <div className="overflow-hidden">
            <h1
              ref={titleRef}
              className="font-title font-medium leading-[0.92] tracking-[-0.04em] uppercase"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}
            >
              <span className="text-white">Nuestros</span>{" "}
              <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                Proyectos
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

      {/* ── 3D project grid ── */}
      <motion.div
        style={{ rotateX: rX, rotateZ: rZ, translateY: tY, opacity: gridOp }}
        className="relative z-10"
      >
        <motion.div className="flex flex-row-reverse items-stretch gap-5 mb-5 justify-center">
          {row1.map((p, i) => <GridCard key={`r1-${i}`} project={p} tx={txFwd} />)}
        </motion.div>
        <motion.div className="flex flex-row items-stretch gap-5 justify-center">
          {row2.map((p, i) => <GridCard key={`r2-${i}`} project={p} tx={txRev} />)}
        </motion.div>
      </motion.div>

      {/* Rule at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.05] z-20" />
    </section>
  )
}
