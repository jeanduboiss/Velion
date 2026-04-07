"use client"

import { useState, useMemo, useCallback } from "react"
import { useTranslations } from "next-intl"
import { motion, AnimatePresence } from "framer-motion"

/* ── Module-level constants (stable references, no re-creation per render) ── */

// Ambient glow background style - Suavizado para integración perfecta
const AMBIENT_GLOW_STYLE: React.CSSProperties = {
    background: "radial-gradient(ellipse at center top, rgba(255,85,0,0.04) 0%, transparent 80%)",
}

// Shared letter-spacing style used on step numbers, watermark, and heading
const LETTER_SPACING_TIGHT: React.CSSProperties = { letterSpacing: "-0.04em" }

// Card background styles keyed by active state (glassmorphism)
const BG_ACTIVE: React.CSSProperties = { backgroundColor: "rgba(255,255,255,0.08)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)" }
const BG_INACTIVE: React.CSSProperties = { backgroundColor: "rgba(255,255,255,0.04)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)" }

// Motion animation configs for the active-content reveal
const CONTENT_INITIAL = { opacity: 0, y: 20 } as const
const CONTENT_ANIMATE = { opacity: 1, y: 0 } as const
const CONTENT_EXIT = { opacity: 0, y: 10, transition: { duration: 0.2 } } as const
const CONTENT_TRANSITION = { duration: 0.4, delay: 0.1 } as const

/* ── Component ─────────────────────────────────────────────────────────────── */

export function Process() {
    const t = useTranslations("home.process")
    const [activeStep, setActiveStep] = useState<number>(0)

    const steps = useMemo(
        () => t.raw("steps") as Array<{ mainHeading: string; subHeading: string; description: string }>,
        [t]
    )

    const handleStepClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const index = Number(e.currentTarget.dataset.index)
        setActiveStep(index)
    }, [])

    const handleStepHover = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const index = Number(e.currentTarget.dataset.index)
        setActiveStep(index)
    }, [])

    return (
        <section
            id="process-section"
            className="relative px-6 py-24 sm:px-8 sm:py-32 md:px-12 md:py-40 bg-transparent"
            aria-labelledby="process-heading"
        >
            {/* Ambient top glow */}
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[50%] h-[25%] pointer-events-none"
                style={AMBIENT_GLOW_STYLE}
            />

            <div className="container mx-auto max-w-6xl">
                {/* Header */}
                <header className="mb-14">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                    </div>
                    <h2
                        id="process-heading"
                        className="font-title font-medium text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-white"
                    >
                        {t("titlePrefix")}{" "}
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            {t("titleAccent")}
                        </span>
                    </h2>
                    <p className="mt-5 font-sans text-base text-white/40 max-w-lg leading-relaxed">
                        {t("subtitle")}
                    </p>
                </header>

                {/* Accordion */}
                <div
                    className="flex flex-col md:flex-row gap-4 h-[550px] sm:h-[650px] md:h-[500px]"
                    role="list"
                    aria-label={t("title")}
                >
                    {steps.map((step, index) => {
                        const isActive = activeStep === index
                        const stepNum = String(index + 1).padStart(2, "0")

                        return (
                            <motion.div
                                key={`${step.mainHeading}-${index}`}
                                role="listitem"
                                data-index={index}
                                onClick={handleStepClick}
                                onMouseEnter={handleStepHover}
                                className={`relative rounded-3xl overflow-hidden cursor-pointer border border-white/10 transition-all duration-500 ease-out flex-shrink-0 transform-gpu ${
                                    isActive ? "md:flex-[3] flex-[4]" : "md:flex-1 flex-1"
                                }`}
                                style={isActive ? BG_ACTIVE : BG_INACTIVE}
                            >
                                <div className="relative h-full w-full p-6 sm:p-8 flex flex-col justify-between z-20">
                                    {/* Top: number + arrow */}
                                    <div className="flex justify-between items-start">
                                        <span
                                            className={`font-title text-xl font-medium uppercase tracking-tight transition-colors duration-300 ${
                                                isActive ? "text-[#ff5500]" : "text-white/40"
                                            }`}
                                            style={LETTER_SPACING_TIGHT}
                                        >
                                            {stepNum}
                                        </span>

                                        <div
                                            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500 ${
                                                isActive
                                                    ? "bg-white text-black rotate-45 border-white"
                                                    : "border-white/20 text-white/40"
                                            }`}
                                        >
                                            <svg
                                                width="12"
                                                height="12"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                            >
                                                <path d="M7 17L17 7M17 7H7M17 7V17" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Giant watermark number */}
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                                        <span
                                            className={`font-title text-[100px] md:text-[150px] font-medium text-white/[0.04] leading-none select-none transition-[opacity,transform] duration-500 transform-gpu ${
                                                isActive
                                                    ? "opacity-0 scale-90"
                                                    : "opacity-100 scale-100"
                                            }`}
                                            style={LETTER_SPACING_TIGHT}
                                            aria-hidden
                                        >
                                            {stepNum}
                                        </span>
                                    </div>

                                    {/* Bottom: active content */}
                                    <AnimatePresence mode="wait">
                                        {isActive && (
                                            <motion.div
                                                initial={CONTENT_INITIAL}
                                                animate={CONTENT_ANIMATE}
                                                exit={CONTENT_EXIT}
                                                transition={CONTENT_TRANSITION}
                                                className="relative z-30"
                                            >
                                                <h3
                                                    className="font-title text-lg sm:text-2xl md:text-3xl font-medium uppercase text-white leading-none mb-3"
                                                    style={LETTER_SPACING_TIGHT}
                                                >
                                                    {step.mainHeading}
                                                </h3>
                                                <p className="font-sans text-xs font-medium tracking-widest uppercase text-[#ff5500]/80 mb-3">
                                                    {step.subHeading}
                                                </p>
                                                <p className="font-sans text-[13px] font-light leading-relaxed text-white/50 max-w-md">
                                                    {step.description}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
