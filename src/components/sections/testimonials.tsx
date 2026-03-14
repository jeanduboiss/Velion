"use client"

import React, { useMemo } from "react"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"
import { Marquee } from "@/components/ui/marquee"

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
        <figure
            className={cn(
                "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
                "border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08]"
            )}
        >
            <div className="flex flex-row items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
                    <span className="text-[10px] font-medium text-white/70 tracking-wide">
                        {initials}
                    </span>
                </div>
                <div className="flex flex-col">
                    <figcaption className="text-sm font-medium text-white">
                        {item.name}
                    </figcaption>
                    <p className="text-xs text-white/40">
                        {item.role}
                    </p>
                </div>
            </div>
            <blockquote className="mt-2 text-sm text-white/50 leading-relaxed">
                &ldquo;{item.text}&rdquo;
            </blockquote>
            <div className="flex items-center gap-0.5 mt-2">
                {Array.from({ length: rating }).map((_, i) => (
                    <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-[#ff5500]">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                ))}
            </div>
        </figure>
    )
}

/* ═══════════════════════════ Main ═══════════════════════════ */

export function Testimonials() {
    const t = useTranslations("home.testimonials")
    const items = useMemo(() => {
        const raw = t.raw("items")
        return Array.isArray(raw) ? (raw as TestimonialItem[]) : []
    }, [t])

    const firstRow = items.slice(0, Math.ceil(items.length / 2))
    const secondRow = items.slice(Math.ceil(items.length / 2))

    return (
        <section id="testimonials-section" className="relative bg-transparent py-24 md:py-32 overflow-hidden">

            {/* Header */}
            <div className="max-w-[1600px] mx-auto w-full px-8 lg:px-20 mb-16">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-5 h-[1px] bg-[#ff5500]" />
                    <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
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

            {/* Horizontal Marquee */}
            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden gap-4">
                <Marquee pauseOnHover className="[--duration:30s]">
                    {firstRow.map((item) => (
                        <ReviewCard key={item.name} item={item} />
                    ))}
                </Marquee>
                <Marquee reverse pauseOnHover className="[--duration:30s]">
                    {secondRow.map((item) => (
                        <ReviewCard key={item.name} item={item} />
                    ))}
                </Marquee>
            </div>
        </section>
    )
}
