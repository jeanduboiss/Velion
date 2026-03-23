"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { ArrowUpRight } from "lucide-react"
import { TypingAnimation } from "@/components/ui/typing-animation"
import { useTheme } from "next-themes"
import { useState, useEffect } from "react"

// -- Motion animation constants --
const CTA_INITIAL = { opacity: 0, y: 14 } as const
const CTA_ANIMATE = { opacity: 1, y: 0 } as const
const CTA_TRANSITION = { duration: 0.8, delay: 0.55 } as const
const HOVER_SCALE = { scale: 1.02 } as const
const TAP_SCALE = { scale: 0.98 } as const

// -- Static inline style constants --
const SECTION_STYLE = { minHeight: "100vh" } as const
const CONTENT_Z = { zIndex: 2 } as const
const WATERMARK_Z = { zIndex: 50 } as const
const WATERMARK_BLUR = { filter: "blur(2px)" } as const
const CTA_SECONDARY_STYLE = {
    background: "rgba(0,0,0,0.35)",
} as const
const HEADLINE_FONT = { fontSize: "clamp(2.6rem, 5vw, 4.6rem)" } as const

export function Hero() {
    const params = useParams()
    const locale = (params?.locale as string) || "es"
    const t = useTranslations("home.hero")
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])
    const isDark = !mounted || resolvedTheme === "dark"

    return (
        <section
            className="relative overflow-visible flex flex-col justify-center"
            style={SECTION_STYLE}
        >
            {/* Contenido centrado */}
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 px-5 sm:px-8 md:px-12 lg:px-16 pt-24 md:pt-16 lg:pt-0 pb-32 lg:pb-40" style={CONTENT_Z}>

                {/* Izquierda: heading */}
                <div className="flex flex-col gap-6">
                    <h1
                        className="font-title font-medium leading-[0.92] tracking-[-0.04em]"
                        style={HEADLINE_FONT}
                    >
                        <TypingAnimation
                            as="span"
                            className="block font-title font-medium leading-[0.92] tracking-[-0.04em] text-white"
                            duration={60}
                            delay={600}
                            showCursor={false}
                            startOnView={false}
                        >
                            {t("headlineLine1")}
                        </TypingAnimation>
                        <TypingAnimation
                            as="span"
                            className="block font-title font-medium leading-[0.92] tracking-[-0.04em] text-white"
                            duration={60}
                            delay={600 + t("headlineLine1").length * 60}
                            showCursor={false}
                            startOnView={false}
                        >
                            {t("headlineLine2")}
                        </TypingAnimation>
                        <TypingAnimation
                            as="span"
                            className="block font-title font-medium leading-[0.92] tracking-[-0.04em] font-serif italic font-normal text-white/90"
                            duration={60}
                            delay={600 + (t("headlineLine1").length + t("headlineLine2").length) * 60}
                            showCursor={true}
                            cursorStyle="line"
                            startOnView={false}
                        >
                            {t("headlineLine3")}
                        </TypingAnimation>
                    </h1>
                </div>

                {/* Derecha: subheadline + CTAs */}
                <div className="flex flex-col gap-8 lg:justify-end lg:items-end lg:pb-1">
                    <p className="text-white/55 text-[15px] leading-relaxed max-w-[280px] sm:max-w-[340px] lg:text-right font-sans">
                        {t("subheadline")}
                    </p>

                    <motion.div
                        initial={CTA_INITIAL}
                        animate={CTA_ANIMATE}
                        transition={CTA_TRANSITION}
                        className="flex flex-wrap items-center gap-3"
                    >
                        <a href="#projects-section" suppressHydrationWarning>
                            <motion.button
                                whileHover={HOVER_SCALE}
                                whileTap={TAP_SCALE}
                                className="h-11 px-5 rounded-lg bg-white text-black text-[13px] font-medium flex items-center gap-2 transition-colors hover:bg-white/90"
                            >
                                {t("ctaPrimary")}
                                <ArrowUpRight size={14} />
                            </motion.button>
                        </a>

                        <Link href={`/${locale}/contacto`} suppressHydrationWarning>
                            <motion.button
                                whileHover={HOVER_SCALE}
                                whileTap={TAP_SCALE}
                                className="h-11 px-5 rounded-lg border border-white/25 text-white text-[13px] font-medium flex items-center gap-2 transition-colors hover:bg-white/10 hover:border-white/40 md:backdrop-blur-sm"
                                style={CTA_SECONDARY_STYLE}
                            >
                                {t("ctaSecondary")}
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* velion watermark */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-center pointer-events-none select-none" style={WATERMARK_Z}>
                <span
                    className="font-title text-[34vw] leading-[0.75] tracking-[-0.04em] text-white/[0.07] translate-y-[25%] whitespace-nowrap"
                    style={WATERMARK_BLUR}
                >
                    velion
                </span>
            </div>
        </section>
    )
}
