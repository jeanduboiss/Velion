"use client"

import { useTranslations } from "next-intl"
import { motion } from "framer-motion"

const EASE = [0.16, 1, 0.3, 1] as const

// -- Motion animation constants --
const FADE_UP_INITIAL = { opacity: 0, y: 20 } as const
const FADE_UP_ANIMATE = { opacity: 1, y: 0 } as const
const FADE_UP_VIEWPORT = { once: true, margin: "-80px" } as const
const BRIDGE_INITIAL = { opacity: 0, x: -16 } as const
const BRIDGE_ANIMATE = { opacity: 1, x: 0 } as const
const BRIDGE_VIEWPORT_DESKTOP = { once: true, margin: "-60px" } as const
const BRIDGE_VIEWPORT_MOBILE = { once: true } as const

function FadeUp({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
    return (
        <motion.div
            initial={FADE_UP_INITIAL}
            whileInView={FADE_UP_ANIMATE}
            viewport={FADE_UP_VIEWPORT}
            transition={{ duration: 0.6, delay, ease: EASE }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

export function Problem() {
    const t = useTranslations("home.problem")
    const items = t.raw("items") as Array<{ title: string; description: string }>

    return (
        <section className="relative bg-[#050505] pt-20 pb-24 lg:py-32 overflow-hidden">
            <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-16 lg:gap-24">

                    {/* ── Left column ── */}
                    <div className="flex flex-col justify-between gap-12 lg:gap-0">
                        <div>
                            {/* Eyebrow */}
                            <FadeUp delay={0}>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-5 h-[1px] bg-[#ff5500]" />
                                    <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                                        {t("eyebrow")}
                                    </span>
                                </div>
                            </FadeUp>

                            {/* Headline */}
                            <FadeUp delay={0.1}>
                                <h2 className="font-title font-medium text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[0.95] tracking-[-0.04em] text-white">
                                    {t("headline")}
                                    <br />
                                    <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                                        {t("headlineAccent")}
                                    </span>
                                </h2>
                            </FadeUp>

                            {/* Subtext */}
                            <FadeUp delay={0.2}>
                                <p className="mt-6 text-[15px] text-white/40 leading-relaxed max-w-md">
                                    {t("subtext")}
                                </p>
                            </FadeUp>
                        </div>

                        {/* Bridge quote — desktop */}
                        <motion.div
                            initial={BRIDGE_INITIAL}
                            whileInView={BRIDGE_ANIMATE}
                            viewport={BRIDGE_VIEWPORT_DESKTOP}
                            transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
                            className="border-l-2 border-[#ff5500]/40 pl-6 py-1 hidden lg:block"
                        >
                            <p className="font-title text-[1.15rem] leading-[1.5] tracking-[-0.02em] text-white/70">
                                {t("bridge1")}
                            </p>
                            <p className="font-title text-[1.15rem] leading-[1.5] tracking-[-0.02em] text-white/40">
                                {t("bridge2")}
                            </p>
                        </motion.div>
                    </div>

                    {/* ── Right column: problems ── */}
                    <div className="flex flex-col">
                        {items.map((item, i) => {
                            const num = String(i + 1).padStart(2, "0")
                            return (
                                <FadeUp key={i} delay={0.1 + i * 0.12}>
                                    <div className="h-px bg-white/[0.06]" />
                                    <div className="py-7 lg:py-9 flex gap-6 lg:gap-8">
                                        <span className="font-title text-[13px] tracking-[0.15em] text-white/20 pt-1 select-none">
                                            {num}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-title font-medium text-[1.1rem] lg:text-[1.25rem] leading-tight tracking-[-0.02em] text-white mb-2.5">
                                                {item.title}
                                            </h3>
                                            <p className="text-[14px] text-white/35 leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </FadeUp>
                            )
                        })}
                        <div className="h-px bg-white/[0.06]" />
                    </div>

                    {/* Bridge quote — mobile */}
                    <motion.div
                        initial={BRIDGE_INITIAL}
                        whileInView={BRIDGE_ANIMATE}
                        viewport={BRIDGE_VIEWPORT_MOBILE}
                        transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
                        className="border-l-2 border-[#ff5500]/40 pl-6 py-1 lg:hidden"
                    >
                        <p className="font-title text-[1.1rem] leading-[1.5] tracking-[-0.02em] text-white/70">
                            {t("bridge1")}
                        </p>
                        <p className="font-title text-[1.1rem] leading-[1.5] tracking-[-0.02em] text-white/40">
                            {t("bridge2")}
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
