"use client"

import { useState, useRef, useEffect, useMemo, useCallback } from "react"
import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { RefreshCw } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export function Process() {
    const t = useTranslations("home.process")
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
    const sectionRef = useRef<HTMLElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)

    const steps = useMemo(
        () => t.raw("steps") as Array<{ mainHeading: string; subHeading: string; description: string }>,
        [t]
    )

    const activeIndex = hoveredIndex !== null ? hoveredIndex : 0

    const handleMouseEnter = useCallback((index: number) => setHoveredIndex(index), [])
    const handleMouseLeave = useCallback(() => setHoveredIndex(null), [])

    useEffect(() => {
        if (!sectionRef.current || !contentRef.current) return
        const ctx = gsap.context(() => {
            gsap.fromTo(
                contentRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse",
                    },
                }
            )
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden bg-black px-6 py-20 sm:px-8 sm:py-24 md:px-12 md:py-28"
            aria-labelledby="process-heading"
        >
            {/* Ambient top glow */}
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[50%] h-[25%] pointer-events-none"
                style={{
                    background: "radial-gradient(ellipse, rgba(255,85,0,0.06) 0%, transparent 70%)",
                }}
            />

            <div ref={contentRef} className="container mx-auto max-w-6xl">
                {/* Header */}
                <header className="mb-14">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                    </div>
                    <h2
                        id="process-heading"
                        className="font-title font-black text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-white"
                    >
                        {t("titlePrefix")}{" "}
                        <span className="font-serif italic font-normal text-[#ff5500]">
                            {t("titleAccent")}
                        </span>
                    </h2>
                    <p className="mt-5 font-sans text-base text-white/40 max-w-lg leading-relaxed">
                        {t("subtitle")}
                    </p>
                </header>

                {/* Steps */}
                <div
                    className="flex gap-3 sm:gap-4"
                    role="list"
                    aria-label={t("title")}
                    onMouseLeave={handleMouseLeave}
                >
                    {steps.map((step, index) => {
                        const isActive = activeIndex === index
                        const stepNum = String(index + 1).padStart(2, "0")

                        return (
                            <div
                                key={`${step.mainHeading}-${index}`}
                                role="listitem"
                                onMouseEnter={() => handleMouseEnter(index)}
                                className={`flex shrink-0 overflow-hidden rounded-2xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    isActive
                                        ? "min-w-0 flex-[1_1_50%]"
                                        : "min-w-[68px] flex-[0_0_18%] sm:min-w-0 sm:flex-[0_0_calc(16%)]"
                                }`}
                                style={{ minHeight: "300px" }}
                            >
                                <div
                                    className={`flex h-full w-full flex-col rounded-2xl border transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                        isActive
                                            ? "bg-[#111111] border-white/[0.07]"
                                            : "cursor-pointer bg-[#0d0d0d] border-white/[0.04] hover:bg-[#0f0f0f]"
                                    }`}
                                >
                                    {/* Top: number + icon */}
                                    <div className="flex items-center justify-between px-4 py-4 sm:px-5">
                                        <span
                                            className={`font-title text-lg font-black uppercase tracking-tight transition-colors duration-700 sm:text-2xl ${
                                                isActive ? "text-white" : "text-white/40"
                                            }`}
                                            style={{ letterSpacing: "-0.04em" }}
                                        >
                                            {stepNum}
                                        </span>
                                        {isActive && (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.7, rotate: -90 }}
                                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                                className="w-8 h-8 rounded-full bg-[#ff5500]/10 border border-[#ff5500]/20 flex items-center justify-center"
                                            >
                                                <RefreshCw size={13} className="text-[#ff5500]" />
                                            </motion.div>
                                        )}
                                    </div>

                                    {/* Body */}
                                    <div className="relative flex flex-col flex-1 px-4 pb-5 sm:px-5">
                                        {isActive ? (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ duration: 0.35, delay: 0.1 }}
                                                className="flex flex-col gap-3"
                                            >
                                                <h3
                                                    className="font-title text-base font-black uppercase tracking-tight text-white sm:text-xl"
                                                    style={{ letterSpacing: "-0.04em" }}
                                                >
                                                    {step.mainHeading}
                                                </h3>
                                                <p className="font-sans text-[13px] font-semibold text-[#ff5500]/80">
                                                    {step.subHeading}
                                                </p>
                                                <p className="font-sans text-[13px] font-light leading-relaxed text-white/50">
                                                    {step.description}
                                                </p>
                                            </motion.div>
                                        ) : (
                                            <span
                                                className="absolute inset-0 flex items-center justify-center font-title text-[5rem] font-black uppercase tracking-tight text-white/[0.03] sm:text-[7rem] md:text-[8rem]"
                                                style={{ letterSpacing: "-0.04em" }}
                                                aria-hidden
                                            >
                                                {stepNum}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
