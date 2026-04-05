"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { ArrowUpRight } from "lucide-react"
import { MagneticButton } from "@/components/motion/magnetic-button"

export function PortfolioCTA() {
  const t = useTranslations("ProjectsPage.cta")
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const smooth = useSpring(scrollYProgress, { damping: 22, stiffness: 110 })
  const y  = useTransform(smooth, [0, 1], [50, -50])
  const op = useTransform(smooth, [0.1, 0.35, 0.82, 0.96], [0, 1, 1, 0.7])

  return (
    <section ref={ref} className="relative w-full flex items-center justify-center overflow-hidden py-16 md:py-24 z-10">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent z-10" />

      <motion.div style={{ y, opacity: op }} className="relative z-20 w-full max-w-2xl mx-auto px-5 sm:px-8 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-3 mb-5"
        >
          <span className="w-5 h-px bg-[#ff5500]" />
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#ff5500]">{t("eyebrow")}</span>
          <span className="w-5 h-px bg-[#ff5500]" />
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.07 }}
          className="font-title font-medium tracking-[-0.04em] text-white leading-[0.92] mb-4"
          style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}
        >
          {t("title")}{" "}
          <em className="font-serif not-italic italic font-normal text-white/90">{t("titleAccent")}</em>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.14 }}
          className="font-sans text-white/55 text-[15px] leading-relaxed mb-10 max-w-sm mx-auto"
        >
          {t("subtitle")}
        </motion.p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <MagneticButton strength={0.4}>
            <Link
              href="/contacto"
              className="group relative inline-flex items-center gap-2.5 px-8 py-4 bg-white text-black font-sans font-medium text-[13px] rounded-full overflow-hidden hover:text-white transition-colors duration-300"
            >
              <span className="absolute inset-0 bg-[#ff5500] translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              <span className="relative z-10">{t("button")}</span>
              <ArrowUpRight className="relative z-10 w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  )
}
