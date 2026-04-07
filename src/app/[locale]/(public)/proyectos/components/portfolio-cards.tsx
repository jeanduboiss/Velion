"use client"

import { useRef, useCallback, useEffect, useState } from "react"
import {
  motion,
  useMotionValue,
  useSpring,
  useInView,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useTranslations } from "next-intl"
import { projects } from "@/data/projects"

/* ─────────────────────────────────────────────
   3D Tilt Card
───────────────────────────────────────────── */
function TiltCard({
  project,
  index,
  className = "",
}: {
  project: (typeof projects)[0]
  index: number
  className?: string
}) {
  const t = useTranslations("ProjectsPage.showcase")
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.2 })

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const rotateX = useSpring(rawX, { stiffness: 320, damping: 30 })
  const rotateY = useSpring(rawY, { stiffness: 320, damping: 30 })

  // Mouse shine position
  const shineX = useMotionValue(50)
  const shineY = useMotionValue(50)

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = cardRef.current?.getBoundingClientRect()
      if (!rect) return
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / (rect.width / 2)
      const dy = (e.clientY - cy) / (rect.height / 2)
      rawX.set(-dy * 10)
      rawY.set(dx * 10)
      shineX.set(((e.clientX - rect.left) / rect.width) * 100)
      shineY.set(((e.clientY - rect.top) / rect.height) * 100)
    },
    [rawX, rawY, shineX, shineY]
  )

  const onMouseLeave = useCallback(() => {
    rawX.set(0)
    rawY.set(0)
    shineX.set(50)
    shineY.set(50)
  }, [rawX, rawY, shineX, shineY])

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 900,
      }}
      initial={{ opacity: 0, y: 48, scale: 0.96 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] cursor-pointer ${className}`}
    >
      {/* ── Image section ── */}
      <div className="relative w-full h-52 md:h-64 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={index === 0}
        />
        {/* Gradient overlay on image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/70 px-2.5 py-1.5 rounded-full bg-black/50 backdrop-blur border border-white/[0.08]">
            {project.category}
          </span>
        </div>

        {/* Year */}
        <div className="absolute top-4 right-4">
          <span className="font-mono text-[10px] text-white/30">{project.year}</span>
        </div>
      </div>

      {/* ── Mouse shine ── */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${shineX.get()}% ${shineY.get()}%, rgba(255,255,255,0.06) 0%, transparent 60%)`,
        }}
      />

      {/* ── Content ── */}
      <div className="p-6 md:p-8 flex flex-col gap-4">
        {/* Title */}
        <h3
          className="font-title font-medium tracking-[-0.04em] text-white leading-[0.95] group-hover:text-[#ff5500] transition-colors duration-300"
          style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p className="font-sans text-white/50 text-[14px] leading-relaxed line-clamp-2">
          {project.description}
        </p>

        {/* Divider */}
        <div className="h-px w-full bg-white/[0.06]" />

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="font-mono text-[9px] tracking-[0.12em] uppercase text-white/40 px-2.5 py-1 border border-white/[0.06] rounded-full bg-white/[0.02] group-hover:border-[#ff5500]/20 group-hover:text-[#ff5500]/70 transition-colors duration-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bottom row: metric + CTA */}
        <div className="flex items-end justify-between pt-1">
          {project.metrics ? (
            <div className="flex flex-col gap-0.5">
              <span
                className="font-title font-medium text-white tracking-[-0.04em] leading-none"
                style={{ fontSize: "clamp(1.4rem, 2vw, 1.8rem)" }}
              >
                {project.metrics.value}
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#ff5500]">
                {project.metrics.label}
              </span>
            </div>
          ) : (
            <div />
          )}

          {project.link && (
            <Link
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="group/btn flex items-center gap-1.5 font-sans text-[12px] text-white/40 hover:text-white transition-colors duration-200"
            >
              <span>{t("visitProject")}</span>
              <ArrowUpRight className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </Link>
          )}
        </div>
      </div>

      {/* ── Bottom accent bar ── */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ff5500]/0 to-transparent group-hover:via-[#ff5500]/40 transition-all duration-500" />
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   Featured wide card (full-width row)
───────────────────────────────────────────── */
function FeaturedCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const t = useTranslations("ProjectsPage.showcase")
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const rotateX = useSpring(rawX, { stiffness: 260, damping: 28 })
  const rotateY = useSpring(rawY, { stiffness: 260, damping: 28 })

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = ref.current?.getBoundingClientRect()
      if (!rect) return
      const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)
      const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)
      rawX.set(-dy * 6)
      rawY.set(dx * 6)
    },
    [rawX, rawY]
  )
  const onMouseLeave = useCallback(() => {
    rawX.set(0)
    rawY.set(0)
  }, [rawX, rawY])

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", transformPerspective: 1200 }}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] cursor-pointer"
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Image side */}
        <div className="relative h-64 md:h-80 overflow-hidden">
          <motion.div style={{ y: imageY }} className="absolute inset-[-8%]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={index === 0}
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/60 hidden md:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
        </div>

        {/* Content side */}
        <div className="p-8 md:p-10 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="w-4 h-px bg-[#ff5500]" />
              <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#ff5500]">
                {project.category}
              </span>
            </div>

            {/* Title */}
            <h3
              className="font-title font-medium tracking-[-0.04em] text-white leading-[0.92] group-hover:text-[#ff5500] transition-colors duration-300"
              style={{ fontSize: "clamp(1.8rem, 3vw, 2.8rem)" }}
            >
              {project.title}
            </h3>

            {/* Description */}
            <p className="font-sans text-white/50 text-[14px] leading-relaxed">
              {project.description}
            </p>

            {/* Tech */}
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[9px] tracking-[0.12em] uppercase text-white/40 px-2.5 py-1 border border-white/[0.06] rounded-full bg-white/[0.02]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom */}
          <div className="flex items-center justify-between border-t border-white/[0.06] pt-5">
            {project.metrics && (
              <div className="flex flex-col gap-0.5">
                <span
                  className="font-title font-medium text-white tracking-[-0.04em]"
                  style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)" }}
                >
                  {project.metrics.value}
                </span>
                <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#ff5500]">
                  {project.metrics.label}
                </span>
              </div>
            )}

            {project.link && (
              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group/lnk inline-flex items-center gap-2 px-5 py-2.5 border border-white/[0.1] rounded-full font-sans text-[12px] text-white/60 hover:text-white hover:border-[#ff5500]/50 transition-all duration-200"
              >
                {t("visitProject")}
                <ArrowUpRight className="w-3 h-3 group-hover/lnk:translate-x-0.5 group-hover/lnk:-translate-y-0.5 transition-transform" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Accent line bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ff5500]/0 to-transparent group-hover:via-[#ff5500]/40 transition-all duration-500" />
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   Main section export
───────────────────────────────────────────── */
export function PortfolioCards() {
  const t = useTranslations("ProjectsPage.hero")
  const headerRef = useRef<HTMLDivElement>(null)
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.5 })

  // Split: first project as featured, rest as grid
  const [featured, ...rest] = projects

  const headerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  }
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section className="relative w-full z-10 px-5 sm:px-8 md:px-12 lg:px-16 pt-4 pb-12 md:pb-16">
      {/* ── Section header ── */}
      <motion.div
        ref={headerRef}
        variants={headerVariants}
        initial="hidden"
        animate={isHeaderInView ? "visible" : "hidden"}
        className="mb-8 md:mb-10"
      >
        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-5">
          <span className="block w-5 h-px bg-[#ff5500]" />
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#ff5500]">
            {t("eyebrow")}
          </span>
        </motion.div>

        <motion.h2
          variants={itemVariants}
          className="font-title font-medium tracking-[-0.04em] text-white leading-[0.92]"
          style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}
        >
          {t("title")}{" "}
          <em className="font-serif not-italic italic font-normal text-white/90">
            {t("titleAccent")}
          </em>
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="mt-4 font-sans text-white/55 text-[15px] leading-relaxed max-w-[320px]"
        >
          {t("subtitle")}{" "}
          <span className="text-white/80">{t("subtitleHighlight")}</span>
        </motion.p>
      </motion.div>

      {/* ── Cards layout ── */}
      <div className="flex flex-col gap-5">
        {/* Featured first card — full width, 2-col layout */}
        <FeaturedCard project={featured} index={0} />

        {/* Remaining cards — 2-col grid */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {rest.map((project, i) => (
              <TiltCard key={project.id} project={project} index={i + 1} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
