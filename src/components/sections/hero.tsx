"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { ArrowUpRight } from "lucide-react"
import { TypingAnimation } from "@/components/ui/typing-animation"
import { useTheme } from "next-themes"
import { useState, useEffect } from "react"

const SECTION_STYLE = { minHeight: "100vh" } as const
const CONTENT_Z = { zIndex: 2 } as const
const WATERMARK_Z = { zIndex: 50 } as const
const WATERMARK_BLUR = { filter: "blur(2px)" } as const
const HEADLINE_FONT = { fontSize: "clamp(2.6rem, 5vw, 4.6rem)" } as const
const CTA_INITIAL = { opacity: 0, y: 14 } as const
const CTA_ANIMATE = { opacity: 1, y: 0 } as const
const CTA_TRANSITION = { duration: 0.8, delay: 0.55 } as const

const springTransition = { type: "spring" as const, stiffness: 380, damping: 22 }

const primaryBtnVariants = {
    rest:  { scale: 1,    backgroundColor: "#ffffff", boxShadow: "0 0 0px 0px rgba(255,85,0,0)" },
    hover: { scale: 1.05, backgroundColor: "#ff5500", boxShadow: "0 0 24px 4px rgba(255,85,0,0.4)" },
    tap:   { scale: 0.95 },
}
const primaryTextVariants  = { rest: { color: "#000000" }, hover: { color: "#ffffff" } }
const primaryArrowVariants = { rest: { x: 0, y: 0, color: "#000000" }, hover: { x: 2, y: -2, color: "#ffffff" } }

const secondaryBtnVariants = {
    rest:  { scale: 1,    boxShadow: "0 0 0px 0px rgba(255,85,0,0)",    backgroundColor: "rgba(0,0,0,0.35)",   borderColor: "rgba(255,255,255,0.25)" },
    hover: { scale: 1.05, boxShadow: "0 0 20px 2px rgba(255,85,0,0.3)", backgroundColor: "rgba(255,85,0,0.12)", borderColor: "rgba(255,85,0,0.6)" },
    tap:   { scale: 0.95 },
}
const secondaryTextVariants = { rest: { color: "rgba(255,255,255,0.9)" }, hover: { color: "#ffffff" } }

const keywords = [
    "Ingeniería de Software", "SaaS Platforms", "E-commerce",
    "Next.js", "React", "APIs REST", "Dashboards",
    "TypeScript", "UI / UX", "PostgreSQL", "Apps Móviles", "Automatización",
]

export function Hero() {
    const params   = useParams()
    const locale   = (params?.locale as string) || "es"
    const t        = useTranslations("home.hero")
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    return (
        <section
            className="relative flex flex-col justify-center overflow-hidden"
            style={SECTION_STYLE}
        >
            {/* ── Grid: headline left · subheadline + CTAs right ─── */}
            <div
                className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 px-5 sm:px-8 md:px-12 lg:px-16 pt-24 md:pt-16 lg:pt-0 pb-20 lg:pb-24"
                style={CONTENT_Z}
            >
                {/* Left: heading */}
                <div className="flex flex-col gap-6">
                    <h1 className="font-title font-medium leading-[0.92] tracking-[-0.04em]" style={HEADLINE_FONT}>
                        <TypingAnimation
                            as="span"
                            className="block font-title font-medium leading-[0.92] tracking-[-0.04em] text-white"
                            duration={60} delay={600} showCursor={false} startOnView={false}
                        >
                            {t("headlineLine1")}
                        </TypingAnimation>
                        <TypingAnimation
                            as="span"
                            className="block font-title font-medium leading-[0.92] tracking-[-0.04em] text-white"
                            duration={60}
                            delay={600 + t("headlineLine1").length * 60}
                            showCursor={false} startOnView={false}
                        >
                            {t("headlineLine2")}
                        </TypingAnimation>
                        <TypingAnimation
                            as="span"
                            className="block font-title font-medium leading-[0.92] tracking-[-0.04em] font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent"
                            duration={60}
                            delay={600 + (t("headlineLine1").length + t("headlineLine2").length) * 60}
                            showCursor={true} cursorStyle="line" startOnView={false}
                        >
                            {t("headlineLine3")}
                        </TypingAnimation>
                    </h1>
                </div>

                {/* Right: subheadline + CTAs */}
                <div className="flex flex-col gap-8 lg:justify-end lg:items-end lg:pb-1">
                    <p className="text-white/55 text-[15px] leading-relaxed max-w-[280px] sm:max-w-[340px] lg:text-right font-sans">
                        {t("subheadline")}
                    </p>

                    <motion.div
                        initial={CTA_INITIAL} animate={CTA_ANIMATE} transition={CTA_TRANSITION}
                        className="flex flex-wrap items-center gap-3"
                    >
                        {/* Primary */}
                        <a href="#projects-section" suppressHydrationWarning>
                            <motion.button
                                variants={primaryBtnVariants} initial="rest" whileHover="hover" whileTap="tap"
                                transition={springTransition}
                                className="group relative h-12 px-7 rounded-full text-[14px] font-semibold flex items-center gap-2 overflow-hidden"
                            >
                                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-[200%] transition-transform duration-500 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none" />
                                <motion.span variants={primaryTextVariants} transition={{ duration: 0.25 }} className="relative z-10">
                                    {t("ctaPrimary")}
                                </motion.span>
                                <motion.span variants={primaryArrowVariants} transition={{ duration: 0.25 }} className="relative z-10">
                                    <ArrowUpRight size={15} />
                                </motion.span>
                            </motion.button>
                        </a>

                        {/* Secondary */}
                        <Link href={`/${locale}/contacto`} suppressHydrationWarning>
                            <motion.button
                                variants={secondaryBtnVariants} initial="rest" whileHover="hover" whileTap="tap"
                                transition={springTransition}
                                className="h-12 px-7 rounded-full border text-[14px] font-semibold flex items-center gap-2 md:backdrop-blur-sm"
                            >
                                <motion.span variants={secondaryTextVariants} transition={{ duration: 0.25 }}>
                                    {t("ctaSecondary")}
                                </motion.span>
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* ── Watermark ─────────────────────────────────────────── */}
            <div
                className="absolute bottom-0 left-0 right-0 flex justify-center pointer-events-none select-none"
                style={WATERMARK_Z}
            >
                <span
                    className="font-title text-[34vw] leading-[0.75] tracking-[-0.04em] text-white/[0.07] whitespace-nowrap"
                    style={WATERMARK_BLUR}
                >
                    velion
                </span>
            </div>

            {/* ── Marquee de keywords ───────────────────────────────── */}
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 2.2 }}
                className="absolute bottom-0 left-0 right-0 border-t border-white/[0.07] overflow-hidden py-4"
            >
                <div
                    className="flex gap-10 whitespace-nowrap"
                    style={{ animation: "marqueeForward 30s linear infinite", width: "max-content" }}
                >
                    {[...keywords, ...keywords].map((kw, i) => (
                        <span key={i} className="flex items-center gap-10">
                            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/35">{kw}</span>
                            <span className="w-1 h-1 rounded-full bg-[#ff5500]/60 flex-shrink-0" />
                        </span>
                    ))}
                </div>
            </motion.div>
        </section>
    )
}
