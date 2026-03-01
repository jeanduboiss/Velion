"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { ArrowUpRight } from "lucide-react"
import { TypingAnimation } from "@/components/ui/typing-animation"

const EASE = [0.16, 1, 0.3, 1] as const

export function Hero() {
    const params = useParams()
    const locale = (params?.locale as string) || "es"
    const t = useTranslations("home.hero")

    return (
        <section
            className="relative bg-[#050505] overflow-hidden flex flex-col justify-end"
            style={{ minHeight: "85vh" }}
        >
            {/* Glow sutil — centro-derecha */}
            <div
                className="absolute inset-0 pointer-events-none z-0"
                style={{
                    background:
                        "radial-gradient(ellipse 55% 45% at 72% 65%, rgba(255,85,0,0.06) 0%, transparent 70%)",
                }}
            />

            {/* Contenido anclado al fondo */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 px-8 md:px-12 lg:px-16 pb-16 lg:pb-20">

                {/* Izquierda: eyebrow badge + heading */}
                <div className="flex flex-col gap-6">
                    {/* Eyebrow badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="self-start flex items-center gap-2 border border-white/10 rounded-full px-3 py-1.5 bg-white/[0.03]"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#ff5500]" />
                        <span className="text-[11px] tracking-[0.18em] uppercase text-white/55">
                            {t("eyebrow")}
                        </span>
                    </motion.div>

                    {/* Headline — cada linea es un bloque independiente para evitar reflow */}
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
                            className="block font-title font-black leading-[0.92] tracking-[-0.04em] font-serif italic font-normal text-[#ff5500]"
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

                {/* Derecha: subheadline + CTAs — alineado a la derecha */}
                <div className="flex flex-col gap-8 lg:justify-end lg:items-end lg:pb-1">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-white/40 text-[15px] leading-relaxed max-w-[340px] lg:text-right"
                    >
                        {t("subheadline")}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.55 }}
                        className="flex flex-wrap items-center gap-3"
                    >
                        {/* CTA principal: Ver demos → sección de proyectos */}
                        <a href="#projects-section">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="h-11 px-5 rounded-lg bg-[#ff5500] text-white text-[13px] font-semibold flex items-center gap-2 transition-colors hover:bg-[#e04800]"
                            >
                                {t("ctaPrimary")}
                                <ArrowUpRight size={14} />
                            </motion.button>
                        </a>

                        {/* CTA secundario: Agendar consultoría */}
                        <Link href={`/${locale}/contacto`}>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="h-11 px-5 rounded-lg bg-white/[0.05] border border-white/[0.12] text-white text-[13px] font-semibold flex items-center gap-2 transition-colors hover:bg-white/[0.08] hover:border-white/20"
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
