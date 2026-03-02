"use client"

import React, { useMemo, memo } from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { Quote } from "lucide-react"
import { Marquee } from "@/components/ui/marquee"

/* ───────────────── Constants ───────────────── */

const HEADER_INITIAL = { opacity: 0, y: 20 }
const HEADER_ANIMATE = { opacity: 1, y: 0 }
const VIEWPORT_ONCE = { once: true, margin: "-40px" } as const
const HEADER_TRANSITION = { duration: 0.6 }

const MARQUEE_ROW1_STYLE = { "--duration": "45s", "--gap": "1rem" } as React.CSSProperties
const MARQUEE_ROW2_STYLE = { "--duration": "50s", "--gap": "1rem" } as React.CSSProperties

interface TestimonialItem {
    name: string
    role: string
    text: string
}

/* ───────────────────────── Card ───────────────────────── */

const TestimonialCard = memo(function TestimonialCard({ item }: { item: TestimonialItem }) {
    const initials = item.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)

    return (
        <div className="w-[320px] md:w-[360px] shrink-0 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 lg:p-8 hover:bg-white/[0.04] transition-colors duration-500">
            <Quote className="w-7 h-7 text-[#ff5500]/20 mb-4 rotate-180" />
            <p className="text-[14px] lg:text-[15px] text-white/50 leading-relaxed mb-5">
                &ldquo;{item.text}&rdquo;
            </p>
            <div className="h-px bg-white/[0.06] mb-4" />
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#ff5500]/10 border border-[#ff5500]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-[11px] font-medium text-[#ff5500]/70 tracking-wide">
                        {initials}
                    </span>
                </div>
                <div>
                    <p className="text-[13px] font-medium text-white leading-tight">
                        {item.name}
                    </p>
                    <p className="text-[11px] text-white/30 mt-0.5">
                        {item.role}
                    </p>
                </div>
            </div>
        </div>
    )
})

/* ═══════════════════════════ Main ═══════════════════════════ */

export function Testimonials() {
    const t = useTranslations("home.testimonials")
    const items = useMemo(() => {
        const raw = t.raw("items")
        return Array.isArray(raw) ? (raw as TestimonialItem[]) : []
    }, [t])

    const half = Math.ceil(items.length / 2)
    const row1 = useMemo(() => items.slice(0, half), [items, half])
    const row2 = useMemo(() => items.slice(half), [items, half])
    const avatarItems = useMemo(() => items.slice(0, 5), [items])

    return (
        <section className="relative bg-black py-20 lg:py-28 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                {/* Header */}
                <motion.div
                    initial={HEADER_INITIAL}
                    whileInView={HEADER_ANIMATE}
                    viewport={VIEWPORT_ONCE}
                    transition={HEADER_TRANSITION}
                    className="mb-14 lg:mb-20"
                >
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                    </div>
                    <h2 className="font-title font-medium text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-white mb-8">
                        {t("title")}{" "}
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            {t("titleAccent")}
                        </span>
                    </h2>

                    {/* Social proof — avatar circles */}
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {avatarItems.map((item) => {
                                const initials = item.name
                                    .split(" ")
                                    .map((w) => w[0])
                                    .join("")
                                    .slice(0, 2)
                                return (
                                    <div
                                        key={item.name}
                                        className="w-10 h-10 rounded-full bg-[#ff5500]/10 border-2 border-black flex items-center justify-center"
                                    >
                                        <span className="text-[11px] font-medium text-[#ff5500]/70 tracking-wide">
                                            {initials}
                                        </span>
                                    </div>
                                )
                            })}
                            <div className="w-10 h-10 rounded-full bg-[#ff5500]/20 border-2 border-black flex items-center justify-center">
                                <span className="text-[10px] font-medium text-[#ff5500]">
                                    +50
                                </span>
                            </div>
                        </div>
                        <p className="text-[13px] text-white/40">
                            <span className="text-white/70 font-medium">50+</span>{" "}
                            {t("socialProof")}
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Marquee rows */}
            <div className="flex flex-col gap-4">
                <div className="relative">
                    <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 md:w-40 z-10 bg-gradient-to-r from-black to-transparent" />
                    <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 md:w-40 z-10 bg-gradient-to-l from-black to-transparent" />
                    <Marquee reverse pauseOnHover repeat={2} style={MARQUEE_ROW1_STYLE}>
                        {row1.map((item) => (
                            <TestimonialCard key={item.name} item={item} />
                        ))}
                    </Marquee>
                </div>

                <div className="relative">
                    <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 md:w-40 z-10 bg-gradient-to-r from-black to-transparent" />
                    <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 md:w-40 z-10 bg-gradient-to-l from-black to-transparent" />
                    <Marquee pauseOnHover repeat={2} style={MARQUEE_ROW2_STYLE}>
                        {row2.map((item) => (
                            <TestimonialCard key={item.name} item={item} />
                        ))}
                    </Marquee>
                </div>
            </div>
        </section>
    )
}
