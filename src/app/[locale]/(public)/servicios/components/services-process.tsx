"use client"

import { useState, useEffect, type MouseEvent } from "react"
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from "framer-motion"
import { useTranslations } from "next-intl"

interface Step {
    number: string
    title: string
    body: string
}

function Noise() {
    return (
        <div 
            className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none z-0"
            style={{ 
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'repeat',
                backgroundSize: '180px 180px'
            }}
        />
    )
}

function StepCard({ step, index }: { step: Step; index: number }) {
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    const background = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(255,85,0,0.06), transparent 40%)`

    function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent<HTMLDivElement>) {
        const { left, top } = currentTarget.getBoundingClientRect()
        mouseX.set(clientX - left)
        mouseY.set(clientY - top)
    }

    return (
        <motion.div
            className="relative group pt-16 pb-24 px-12 border-r border-white/[0.08] last:border-r-0 overflow-hidden cursor-default"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleMouseMove}
        >
            <motion.div
                className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background }}
            />

            <span className="absolute -bottom-4 -right-4 font-title text-[12rem] font-bold text-white/[0.02] leading-none select-none group-hover:text-white/[0.04] transition-colors duration-500">
                {step.number}
            </span>

            <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                    <span className="font-poppins text-[#ff5500] text-xs tracking-[0.3em] font-bold">
                        {step.number}
                    </span>
                    <div className="h-px w-8 bg-white/10 group-hover:w-12 group-hover:bg-[#ff5500]/50 transition-all duration-500" />
                </div>
                
                <h3 className="font-title text-3xl text-white mb-6 leading-tight tracking-tight group-hover:translate-x-1 transition-transform duration-500">
                    {step.title}
                </h3>
                
                <p className="text-white/40 text-[15px] leading-relaxed font-light max-w-[90%] group-hover:text-white/60 transition-colors duration-500">
                    {step.body}
                </p>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-px bg-white/[0.08]" />
            <motion.div 
                className="absolute bottom-0 left-0 h-px bg-[#ff5500] z-20"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.5, ease: "circOut" }}
            />
        </motion.div>
    )
}

export function ServicesProcess() {
    const t = useTranslations("servicios.process")
    const steps = t.raw("steps") as Step[]
    const [active, setActive] = useState<number | null>(null)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return <section className="relative bg-transparent py-32 md:py-48" />
    }

    return (
        <section className="relative bg-transparent py-32 md:py-48">
            <Noise />
            <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
                <header className="mb-24">
                    <motion.div
                        className="flex items-center gap-4 mb-6"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="w-12 h-px bg-[#ff5500]" />
                        <span className="font-poppins text-[11px] tracking-[0.5em] uppercase text-[#ff5500] font-bold">
                            {t("eyebrow")}
                        </span>
                    </motion.div>

                    <motion.h2 
                        className="font-title font-medium text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.85] tracking-tighter text-white max-w-4xl"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        {t("title")}<br />
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff8800] to-[#ffaa33] bg-clip-text text-transparent italic">
                            {t("titleAccent")}
                        </span>
                    </motion.h2>
                </header>

                <div className="hidden md:grid md:grid-cols-4 gap-0 border-t border-white/[0.08]">
                    {steps.map((step, i) => (
                        <StepCard key={step.number} step={step} index={i} />
                    ))}
                </div>

                <div className="md:hidden space-y-4">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.number}
                            className="border border-white/[0.08] rounded-2xl overflow-hidden bg-white/[0.02] backdrop-blur-sm"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <button
                                className="w-full flex items-center justify-between p-6 text-left"
                                onClick={() => setActive(active === i ? null : i)}
                            >
                                <div className="flex items-center gap-4">
                                    <span className="font-poppins text-[#ff5500] text-xs font-bold">{step.number}</span>
                                    <span className="font-title text-xl text-white tracking-tight">{step.title}</span>
                                </div>
                                <motion.div
                                    animate={{ rotate: active === i ? 45 : 0 }}
                                    className="text-[#ff5500]"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 5v14M5 12h14" />
                                    </svg>
                                </motion.div>
                            </button>

                            <AnimatePresence>
                                {active === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="px-6 pb-6"
                                    >
                                        <p className="text-white/50 text-[15px] leading-relaxed font-light">
                                            {step.body}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
