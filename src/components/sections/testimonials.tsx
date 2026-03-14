"use client"

import React, { useMemo } from "react"
import { useTranslations } from "next-intl"
import { Marquee } from "@/components/ui/marquee"
import { CursorCard, CursorCardsContainer } from "@/components/ui/cursor-cards"

/* ───────────────── Types ───────────────── */

interface TestimonialItem {
    name: string
    role: string
    text: string
    rating?: number
}

/* ───────────────── Review Card ───────────────── */

function ReviewCard({ item }: { item: TestimonialItem }) {
    const initials = item.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    const rating = item.rating ?? 5

    return (
        <CursorCard
            className="h-full w-fit sm:w-64 rounded-xl"
            borderColor="#1a1a1a"
            primaryHue="#ff5500"
            secondaryHue="#ff7a2e"
            illuminationColor="#ff550015"
        >
            <figure className="p-5">
                <div className="flex flex-row items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
                        <span className="text-[11px] font-medium text-white/70 tracking-wide" style={{ fontFamily: "var(--font-neue-haas)" }}>
                            {initials}
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <figcaption className="text-sm font-medium text-white" style={{ fontFamily: "var(--font-cygrotesk)" }}>
                            {item.name}
                        </figcaption>
                        <p className="text-xs text-white/35" style={{ fontFamily: "var(--font-neue-haas)" }}>
                            {item.role}
                        </p>
                    </div>
                </div>
                <blockquote className="mt-3 text-[0.8rem] text-white/50 leading-relaxed" style={{ fontFamily: "var(--font-neue-haas)" }}>
                    &ldquo;{item.text}&rdquo;
                </blockquote>
                <div className="flex items-center gap-0.5 mt-3">
                    {Array.from({ length: rating }).map((_, i) => (
                        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-[#ff5500]">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                    ))}
                </div>
            </figure>
        </CursorCard>
    )
}

/* ═══════════════════════════ Main ═══════════════════════════ */

export function Testimonials() {
    const t = useTranslations("home.testimonials")
    const items = useMemo(() => {
        const raw = t.raw("items")
        return Array.isArray(raw) ? (raw as TestimonialItem[]) : []
    }, [t])

    const col1 = items.filter((_, i) => i % 2 === 0)
    const col2 = items.filter((_, i) => i % 2 === 1)

    return (
        <section id="testimonials-section" className="relative bg-[#050505] py-24 md:py-32 overflow-hidden">

            {/* Header */}
            <div className="max-w-[1600px] mx-auto w-full px-8 lg:px-20 mb-16">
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
            </div>

            {/* 3D Marquee */}
            <CursorCardsContainer className="relative flex h-[400px] sm:h-[500px] md:h-[600px] w-full flex-row items-center justify-center gap-4 overflow-hidden [perspective:300px]">
                <div
                    className="flex flex-row items-center gap-3 sm:gap-4 max-sm:scale-[0.85] max-sm:origin-center"
                    style={{
                        transform: "translateX(-170px) translateY(0px) translateZ(-100px) rotateX(20deg) rotateY(-10deg) rotateZ(20deg)",
                    }}
                >
                    <Marquee pauseOnHover vertical className="[--duration:22s] [--gap:1rem]">
                        {col1.map((item) => (
                            <ReviewCard key={item.name} item={item} />
                        ))}
                    </Marquee>
                    <Marquee reverse pauseOnHover vertical className="[--duration:26s] [--gap:1rem]">
                        {col2.map((item) => (
                            <ReviewCard key={item.name} item={item} />
                        ))}
                    </Marquee>
                    <Marquee pauseOnHover vertical className="[--duration:24s] [--gap:1rem]">
                        {col1.map((item) => (
                            <ReviewCard key={`r-${item.name}`} item={item} />
                        ))}
                    </Marquee>
                    <Marquee reverse pauseOnHover vertical className="[--duration:28s] [--gap:1rem]">
                        {col2.map((item) => (
                            <ReviewCard key={`r-${item.name}`} item={item} />
                        ))}
                    </Marquee>
                </div>

                {/* Fade edges */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[#050505] to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#050505] to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#050505] to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#050505] to-transparent" />
            </CursorCardsContainer>
        </section>
    )
}
