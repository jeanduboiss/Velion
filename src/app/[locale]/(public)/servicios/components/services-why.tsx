"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

interface WhyItem {
    title: string
    body: string
}

const ICONS = [
    /* Ingenieros directos — persona/código */
    <svg key="0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
    </svg>,
    /* Código tuyo — llave/lock */
    <svg key="1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>,
    /* Stack — layers */
    <svg key="2" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
    </svg>,
    /* Visibilidad — ojo */
    <svg key="3" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>,
]

export function ServicesWhy() {
    const t = useTranslations("servicios.why")
    const items = t.raw("items") as WhyItem[]

    return (
        <section className="relative px-6 md:px-16 lg:px-24 py-24 md:py-40">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <motion.div
                    className="mb-16 md:mb-20"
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
                        <br className="hidden md:block" />
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            {t("titleAccent")}
                        </span>
                    </h2>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 border-t border-white/[0.06]">
                    {items.map((item, i) => (
                        <motion.div
                            key={i}
                            className="group relative flex flex-col gap-5 py-10 md:py-12 border-b border-white/[0.06] md:border-r md:odd:border-r md:even:border-r-0 md:pr-16 md:even:pl-16 md:even:pr-0 overflow-hidden"
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: (i % 2) * 0.1 + Math.floor(i / 2) * 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {/* Hover glow */}
                            <div className="absolute inset-0 bg-[#ff5500]/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            {/* Icon */}
                            <div className="w-10 h-10 rounded-xl border border-white/[0.08] flex items-center justify-center text-white/40 group-hover:text-[#ff5500] group-hover:border-[#ff5500]/30 transition-colors duration-400">
                                {ICONS[i]}
                            </div>

                            <div className="flex flex-col gap-2">
                                <h3 className="font-title text-xl md:text-2xl text-white tracking-tight">
                                    {item.title}
                                </h3>
                                <p className="text-white/35 text-sm md:text-base leading-relaxed font-light">
                                    {item.body}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
