"use client"

import { useState, useRef, useEffect, useMemo } from "react"
import { useTranslations } from "next-intl"
import { motion, AnimatePresence } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function Process() {
    const t = useTranslations("home.process")
    const [activeStep, setActiveStep] = useState<number>(0)
    const sectionRef = useRef<HTMLElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)

    const steps = useMemo(
        () => t.raw("steps") as Array<{ mainHeading: string; subHeading: string; description: string }>,
        [t]
    )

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
                        once: true,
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

                {/* Accordion */}
                <div
                    className="flex flex-col md:flex-row gap-4 h-[700px] md:h-[500px]"
                    role="list"
                    aria-label={t("title")}
                >
                    {steps.map((step, index) => {
                        const isActive = activeStep === index
                        const stepNum = String(index + 1).padStart(2, "0")

                        return (
                            <motion.div
                                key={`${step.mainHeading}-${index}`}
                                layout
                                role="listitem"
                                onClick={() => setActiveStep(index)}
                                onMouseEnter={() => setActiveStep(index)}
                                className={`relative rounded-3xl overflow-hidden cursor-pointer border border-white/10 transition-all duration-500 ease-out flex-shrink-0 ${
                                    isActive ? "md:flex-[3] flex-[4]" : "md:flex-1 flex-1"
                                }`}
                                style={{
                                    backgroundColor: isActive ? "#111" : "#0a0a0a",
                                }}
                            >
                                <div className="relative h-full w-full p-6 sm:p-8 flex flex-col justify-between z-20">
                                    {/* Top: number + arrow */}
                                    <div className="flex justify-between items-start">
                                        <span
                                            className={`font-title text-xl font-black uppercase tracking-tight transition-colors duration-300 ${
                                                isActive ? "text-[#ff5500]" : "text-white/40"
                                            }`}
                                            style={{ letterSpacing: "-0.04em" }}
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
                                            className={`font-title text-[100px] md:text-[150px] font-black text-white/[0.04] leading-none select-none transition-all duration-500 ${
                                                isActive
                                                    ? "opacity-0 scale-90 blur-sm"
                                                    : "opacity-100 scale-100 blur-0"
                                            }`}
                                            style={{ letterSpacing: "-0.04em" }}
                                            aria-hidden
                                        >
                                            {stepNum}
                                        </span>
                                    </div>

                                    {/* Bottom: active content */}
                                    <AnimatePresence mode="wait">
                                        {isActive && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 10, transition: { duration: 0.2 } }}
                                                transition={{ duration: 0.4, delay: 0.1 }}
                                                className="relative z-30"
                                            >
                                                <h3
                                                    className="font-title text-lg sm:text-2xl md:text-3xl font-black uppercase text-white leading-none mb-3"
                                                    style={{ letterSpacing: "-0.04em" }}
                                                >
                                                    {step.mainHeading}
                                                </h3>
                                                <p className="font-sans text-xs font-semibold tracking-widest uppercase text-[#ff5500]/80 mb-3">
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
