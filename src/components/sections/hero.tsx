"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { ArrowUpRight } from "lucide-react"
import { TypingAnimation } from "@/components/ui/typing-animation"
import { HyperText } from "@/components/ui/hyper-text"

const EASE = [0.16, 1, 0.3, 1] as const

export function Hero() {
    const params = useParams()
    const locale = (params?.locale as string) || "es"
    const t = useTranslations("home.hero")

    return (
        <section
            className="relative overflow-hidden flex flex-col justify-end"
            style={{ minHeight: "100vh" }}
        >
            {/* Contenido anclado al fondo */}
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 px-8 md:px-12 lg:px-16 pb-16 lg:pb-20" style={{ zIndex: 2 }}>

                {/* Izquierda: eyebrow badge + heading */}
                <div className="flex flex-col gap-6">
                    {/* Eyebrow badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="self-start flex items-center gap-2 border border-white/20 rounded-full px-3 py-1.5"
                        style={{ background: "rgba(0,0,0,0.3)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                        <span className="text-[11px] tracking-[0.18em] uppercase text-white/70">
                            {t("eyebrow")}
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <h1
                        className="font-title font-black leading-[0.92] tracking-[-0.04em]"
                        style={{ fontSize: "clamp(2.6rem, 5vw, 4.6rem)" }}
                    >
                        <TypingAnimation
                            as="span"
                            className="block font-title font-black leading-[0.92] tracking-[-0.04em] text-white"
                            duration={60}
                            delay={600}
                            showCursor={false}
                            startOnView={false}
                        >
                            {t("headlineLine1")}
                        </TypingAnimation>
                        <TypingAnimation
                            as="span"
                            className="block font-title font-black leading-[0.92] tracking-[-0.04em] text-white"
                            duration={60}
                            delay={600 + t("headlineLine1").length * 60}
                            showCursor={false}
                            startOnView={false}
                        >
                            {t("headlineLine2")}
                        </TypingAnimation>
                        <TypingAnimation
                            as="span"
                            className="block font-title font-black leading-[0.92] tracking-[-0.04em] font-serif italic font-normal text-white/90"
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
                    <HyperText
                        as="p"
                        className="text-white/55 text-[15px] leading-relaxed max-w-[340px] lg:text-right font-sans"
                        duration={1200}
                        delay={800}
                        startOnView={false}
                        animateOnHover={false}
                    >
                        {t("subheadline")}
                    </HyperText>

                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.55 }}
                        className="flex flex-wrap items-center gap-3"
                    >
                        <a href="#projects-section">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="h-11 px-5 rounded-lg bg-white text-black text-[13px] font-semibold flex items-center gap-2 transition-colors hover:bg-white/90"
                            >
                                {t("ctaPrimary")}
                                <ArrowUpRight size={14} />
                            </motion.button>
                        </a>

                        <Link href={`/${locale}/contacto`}>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="h-11 px-5 rounded-lg border border-white/25 text-white text-[13px] font-semibold flex items-center gap-2 transition-colors hover:bg-white/10 hover:border-white/40"
                                style={{ background: "rgba(0,0,0,0.2)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
                            >
                                {t("ctaSecondary")}
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
