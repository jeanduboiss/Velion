"use client"

import React, { memo, useMemo } from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { Quote } from "lucide-react"

/* ───────────────── Constants ───────────────── */

const HEADER_INITIAL = { opacity: 0, y: 20 }
const HEADER_ANIMATE = { opacity: 1, y: 0 }
const VIEWPORT_ONCE = { once: true, margin: "-40px" } as const
const HEADER_TRANSITION = { duration: 0.6 }

const CARD_INITIAL = { opacity: 0, y: 30 }
const CARD_ANIMATE = { opacity: 1, y: 0 }

interface TestimonialItem {
    name: string
    role: string
    text: string
}

/* ═══════════════════════════ Main ═══════════════════════════ */

export function Testimonials() {
    const t = useTranslations("home.testimonials")
    const items = useMemo(() => {
        const raw = t.raw("items")
        return Array.isArray(raw) ? (raw as TestimonialItem[]) : []
    }, [t])

    const half = Math.ceil(items.length / 2)
    const left = items.slice(0, half)
    const right = items.slice(half)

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
                    <h2 className="font-title font-black text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-white">
                        {t("title")}{" "}
                        <span className="font-serif italic font-normal text-[#ff5500]">
                            {t("titleAccent")}
                        </span>
                    </h2>
                </motion.div>

                {/* Masonry 2-column layout */}
                <div className="columns-1 md:columns-2 gap-5 lg:gap-6">
                    {/* Left column */}
                    {left.map((item, i) => (
                        <TestimonialCard key={item.name} item={item} index={i} />
                    ))}
                    {/* Right column */}
                    {right.map((item, i) => (
                        <TestimonialCard
                            key={item.name}
                            item={item}
                            index={i + left.length}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ───────────────────────── Testimonial Card ───────────────────────── */

const TestimonialCard = memo(function TestimonialCard({
    item,
    index,
}: {
    item: TestimonialItem
    index: number
}) {
    const initials = item.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)

    return (
        <motion.div
            initial={CARD_INITIAL}
            whileInView={CARD_ANIMATE}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: index * 0.07 }}
            className="break-inside-avoid mb-5 lg:mb-6"
        >
            <div className="relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 lg:p-8 group hover:bg-white/[0.04] transition-colors duration-500">
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-[#ff5500]/20 mb-5 rotate-180" />

                {/* Text */}
                <p className="text-[15px] lg:text-[16px] text-white/50 leading-relaxed mb-6">
                    &ldquo;{item.text}&rdquo;
                </p>

                {/* Divider */}
                <div className="h-px bg-white/[0.06] mb-5" />

                {/* Author */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#ff5500]/10 border border-[#ff5500]/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-[12px] font-bold text-[#ff5500]/70 tracking-wide">
                            {initials}
                        </span>
                    </div>
                    <div>
                        <p className="text-[14px] font-semibold text-white leading-tight">
                            {item.name}
                        </p>
                        <p className="text-[12px] text-white/30 mt-0.5">
                            {item.role}
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    )
})
