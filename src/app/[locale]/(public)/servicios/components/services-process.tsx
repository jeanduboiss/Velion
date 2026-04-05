"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useTranslations } from "next-intl"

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
        <section className="relative px-6 md:px-16 lg:px-24 py-24 md:py-40">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <motion.div
                    className="mb-20 md:mb-28"
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-5 h-px bg-[#ff5500]" />
                        <span className="font-mono text-[11px] tracking-[0.4em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                    </div>
                    <h2 className="font-title font-medium text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-white">
                        {t("title")}{" "}
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            {t("titleAccent")}
                        </span>
                    </h2>
                </motion.div>

                {/* Steps — desktop: horizontal grid, mobile: accordion */}
                <div className="hidden md:grid md:grid-cols-4 gap-0 border-t border-white/[0.06]">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.number}
                            className="relative pt-10 pb-12 pr-10 border-r border-white/[0.06] last:border-r-0 group cursor-default"
                            initial={{ opacity: 0, y: 32 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {/* Hover accent line */}
                            <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#ff5500] group-hover:w-full transition-all duration-500 ease-out" />

                            <span className="block font-mono text-[#ff5500]/50 text-[11px] tracking-[0.4em] mb-6">
                                {step.number}
                            </span>
                            <h3 className="font-title text-2xl md:text-3xl text-white mb-4 leading-tight tracking-tight group-hover:text-white/90 transition-colors">
                                {step.title}
                            </h3>
                            <p className="text-white/35 text-sm leading-relaxed font-light">
                                {step.body}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Steps — mobile: accordion */}
                <div className="md:hidden flex flex-col">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.number}
                            className="border-t border-white/[0.06]"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <button
                                className="w-full flex items-center justify-between py-6 text-left gap-4"
                                onClick={() => setActive(active === i ? null : i)}
                            >
                                <div className="flex items-center gap-5">
                                    <span className="font-mono text-[#ff5500]/50 text-[10px] tracking-[0.4em] shrink-0">
                                        {step.number}
                                    </span>
                                    <span className="font-title text-xl text-white leading-tight">
                                        {step.title}
                                    </span>
                                </div>
                                <motion.div
                                    animate={{ rotate: active === i ? 45 : 0 }}
                                    transition={{ duration: 0.25 }}
                                    className="w-5 h-5 shrink-0 flex items-center justify-center text-white/30"
                                >
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                </motion.div>
                            </button>

                            <AnimatePresence>
                                {active === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <p className="pb-6 pl-10 text-white/35 text-sm leading-relaxed font-light">
                                            {step.body}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                    <div className="border-t border-white/[0.06]" />
                </div>
            </div>
        </section>
    )
}
