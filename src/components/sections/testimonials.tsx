"use client"

import React, { useRef, useMemo, memo } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useTranslations } from "next-intl"

/* ───────────────── Types ───────────────── */

interface TestimonialItem {
    name: string
    role: string
    text: string
    rating?: number
}

/* ───────────────── Avatar ───────────────── */

function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
    const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    const sizes = { sm: "w-10 h-10 text-[11px]", md: "w-14 h-14 text-[13px]", lg: "w-20 h-20 text-[18px]" }
    return (
        <div className={`${sizes[size]} rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0`}>
            <span className="font-medium text-white/80 tracking-wide" style={{ fontFamily: "var(--font-neue-haas)" }}>
                {initials}
            </span>
        </div>
    )
}

/* ───────────────── Hero Card ───────────────── */

const HeroCard = memo(function HeroCard({ item }: { item: TestimonialItem }) {
    const rating = item.rating ?? 5
    return (
        <div className="w-full h-full flex flex-col justify-center px-10 md:px-16 lg:px-20">
            <div className="flex flex-col md:flex-row items-center md:items-stretch gap-8 md:gap-12 w-full">
                {/* Left: author */}
                <div className="flex flex-col items-center md:items-start gap-4 md:w-48 flex-shrink-0">
                    <Avatar name={item.name} size="lg" />
                    <div className="text-center md:text-left">
                        <p className="text-[1.1rem] font-medium text-white leading-tight" style={{ fontFamily: "var(--font-cygrotesk)" }}>
                            {item.name}
                        </p>
                        <p className="text-[0.8rem] text-white/50 mt-1" style={{ fontFamily: "var(--font-neue-haas)" }}>
                            {item.role}
                        </p>
                    </div>
                </div>

                {/* Divider */}
                <div className="hidden md:block w-px bg-white/20 self-stretch" />

                {/* Right: quote + rating */}
                <div className="flex-1 flex flex-col justify-between gap-6">
                    <p
                        className="text-[1.2rem] md:text-[1.4rem] lg:text-[1.6rem] text-white/90 leading-[1.55]"
                        style={{ fontFamily: "var(--font-neue-haas)" }}
                    >
                        &ldquo;{item.text}&rdquo;
                    </p>
                    <div className="flex items-center gap-2 self-end">
                        <span className="text-[1.4rem] font-medium text-white" style={{ fontFamily: "var(--font-cygrotesk)" }}>
                            {rating}/5
                        </span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    )
})

/* ───────────────── Carousel Card ───────────────── */

const CarouselCard = memo(function CarouselCard({ item }: { item: TestimonialItem }) {
    const rating = item.rating ?? 5
    return (
        <div className="flex-none w-[320px] md:w-[420px] h-full rounded-[20px] border border-white/[0.07] bg-[#141414] p-7 md:p-8 flex flex-col justify-between cursor-grab active:cursor-grabbing">
            <div className="flex gap-5 items-start">
                {/* Left */}
                <div className="flex flex-col items-center gap-3 w-[100px] flex-shrink-0">
                    <Avatar name={item.name} size="sm" />
                    <div className="text-center">
                        <p className="text-[0.75rem] font-medium text-white leading-snug" style={{ fontFamily: "var(--font-cygrotesk)" }}>
                            {item.name}
                        </p>
                        <p className="text-[0.65rem] text-white/35 mt-0.5 leading-snug" style={{ fontFamily: "var(--font-neue-haas)" }}>
                            {item.role}
                        </p>
                    </div>
                </div>

                {/* Divider */}
                <div className="w-px bg-white/[0.08] self-stretch" />

                {/* Quote */}
                <p className="text-[0.8rem] text-white/55 leading-relaxed flex-1" style={{ fontFamily: "var(--font-neue-haas)" }}>
                    &ldquo;{item.text}&rdquo;
                </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1.5 justify-end mt-5">
                <span className="text-[0.9rem] font-medium text-white/60" style={{ fontFamily: "var(--font-cygrotesk)" }}>
                    {rating}/5
                </span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="text-[#ff5500]">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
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

    const sectionRef = useRef<HTMLDivElement>(null)

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    })

    /* ── Hero card transforms ── */
    const heroScale = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [1, 1, 0.68, 0.68])
    const heroBorderRadius = useTransform(scrollYProgress, [0.35, 0.65], ["0px", "20px"])
    const heroBg = useTransform(scrollYProgress, [0.35, 0.65], ["#ff5500", "#141414"])

    /* ── Carousel transforms ── */
    const carouselOpacity = useTransform(scrollYProgress, [0.35, 0.65], [0, 1])
    const carouselXLeft = useTransform(scrollYProgress, [0.35, 0.65], [60, 0])
    const carouselXRight = useTransform(scrollYProgress, [0.35, 0.65], [-60, 0])

    /* ── Header ── */
    const headerOpacity = useTransform(scrollYProgress, [0, 0.12, 0.3], [0, 1, 1])
    const headerY = useTransform(scrollYProgress, [0, 0.12], [20, 0])

    const heroItem = items[0]
    const otherItems = items.slice(1)
    const leftItems = otherItems.slice(0, Math.ceil(otherItems.length / 2))
    const rightItems = otherItems.slice(Math.ceil(otherItems.length / 2))

    if (!heroItem) return null

    return (
        <section
            ref={sectionRef}
            className="relative bg-[#050505]"
            style={{ height: "250vh" }}
        >
            {/* Sticky viewport */}
            <div className="sticky top-0 h-screen flex flex-col overflow-hidden">

                {/* Header */}
                <motion.div
                    style={{ opacity: headerOpacity, y: headerY }}
                    className="max-w-[1600px] mx-auto w-full px-8 lg:px-20 pt-16 pb-6 flex-shrink-0"
                >
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span
                            className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]"
                            style={{ fontFamily: "var(--font-neue-haas)" }}
                        >
                            {t("eyebrow")}
                        </span>
                    </div>
                    <h2 className="font-title font-medium text-[clamp(1.8rem,3.5vw,3.5rem)] leading-[0.9] tracking-[-0.04em] text-white">
                        {t("title")}{" "}
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            {t("titleAccent")}
                        </span>
                    </h2>
                </motion.div>

                {/* Cards area */}
                <div className="flex-1 flex items-center justify-center px-4 min-h-0">
                    <div className="relative w-full max-w-[1200px] h-[320px] md:h-[380px]">

                        {/* Left carousel cards */}
                        <motion.div
                            style={{ opacity: carouselOpacity, x: carouselXLeft }}
                            className="absolute right-full top-0 bottom-0 flex items-center gap-4 pr-4"
                        >
                            {leftItems.map((item) => (
                                <CarouselCard key={item.name} item={item} />
                            ))}
                        </motion.div>

                        {/* Hero card (center) */}
                        <motion.div
                            style={{
                                scale: heroScale,
                                borderRadius: heroBorderRadius,
                                backgroundColor: heroBg,
                            }}
                            className="absolute inset-0 overflow-hidden"
                        >
                            <HeroCard item={heroItem} />
                        </motion.div>

                        {/* Right carousel cards */}
                        <motion.div
                            style={{ opacity: carouselOpacity, x: carouselXRight }}
                            className="absolute left-full top-0 bottom-0 flex items-center gap-4 pl-4"
                        >
                            {rightItems.map((item) => (
                                <CarouselCard key={item.name} item={item} />
                            ))}
                        </motion.div>

                    </div>
                </div>

                {/* Bottom spacer */}
                <div className="h-12 flex-shrink-0" />
            </div>
        </section>
    )
}
