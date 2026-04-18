"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"

interface Step {
    number: string
    title: string
    body: string
}

export function ServicesProcess() {
    const t = useTranslations("servicios.process")
    const steps = t.raw("steps") as Step[]
    const [active, setActive] = useState<number | null>(null)

    return (
        <section className="relative px-6 md:px-16 lg:px-24 py-24 md:py-32 border-t border-white/10">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <motion.div
                    className="mb-20 md:mb-24"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-8 h-[2px] bg-[#c2210f]" />
                        <span className="font-mono text-xs tracking-widest uppercase text-[#c2210f]">
                            {t("eyebrow")}
                        </span>
                    </div>
                    <h2 className="font-title font-medium text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] tracking-[-0.04em] text-white">
                        {t("title")}{" "}
                        <span className="font-serif italic font-normal text-transparent bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text">
                            {t("titleAccent")}
                        </span>
                    </h2>
                </motion.div>

                {/* Steps — desktop: vertical list with big numbers */}
                <div className="hidden md:flex flex-col gap-0 border-t border-[#333333]">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.number}
                            className="group flex gap-12 py-12 border-b border-[#333333]"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                        >
                            <div className="w-1/4 flex-shrink-0">
                                <span className="font-title text-8xl text-[#333333] group-hover:text-[#c2210f] transition-colors duration-500">
                                    {step.number}
                                </span>
                            </div>
                            <div className="w-1/3 flex-shrink-0 pt-4">
                                <h3 className="font-title text-3xl text-white leading-tight tracking-tight">
                                    {step.title}
                                </h3>
                            </div>
                            <div className="flex-1 pt-5">
                                <p className="text-[#a1a1aa] text-lg leading-relaxed font-sans">
                                    {step.body}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Steps — mobile: accessible accordion */}
                <div className="md:hidden flex flex-col border-t border-[#333333]">
                    {steps.map((step, i) => {
                        const isExpanded = active === i
                        return (
                            <motion.div
                                key={step.number}
                                className="border-b border-[#333333]"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ delay: i * 0.05, duration: 0.5, ease: "easeOut" }}
                            >
                                <button
                                    id={`accordion-btn-${i}`}
                                    aria-expanded={isExpanded}
                                    aria-controls={`accordion-content-${i}`}
                                    className="w-full flex items-center justify-between py-8 text-left gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2210f]"
                                    onClick={() => setActive(isExpanded ? null : i)}
                                >
                                    <div className="flex items-center gap-6">
                                        <span className="font-title text-4xl text-[#333333]">
                                            {step.number}
                                        </span>
                                        <span className={cn("font-title text-xl transition-colors", isExpanded ? "text-[#c2210f]" : "text-white")}>
                                            {step.title}
                                        </span>
                                    </div>
                                    <div
                                        className="w-6 h-6 shrink-0 flex items-center justify-center text-[#a1a1aa]"
                                    >
                                        <motion.div animate={{ rotate: isExpanded ? 45 : 0 }} transition={{ duration: 0.2 }}>
                                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                                <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                                            </svg>
                                        </motion.div>
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            id={`accordion-content-${i}`}
                                            role="region"
                                            aria-labelledby={`accordion-btn-${i}`}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeOut" }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-8 text-[#a1a1aa] leading-relaxed font-sans pl-16">
                                                {step.body}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
