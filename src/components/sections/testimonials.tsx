"use client"

import React, { useMemo } from "react"
import { useTranslations } from "next-intl"
import { motion, useMotionValue, useTransform } from "framer-motion"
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

function ReviewCard({ item, index }: { item: TestimonialItem; index: number }) {
    const initials = item.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    const serial = ((index * 7 + 3) % 9) + 1 // deterministic per card

    // Mouse tracking for the spotlight effect
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect()
        mouseX.set(clientX - left)
        mouseY.set(clientY - top)
    }

    const spotlightBg = useTransform(
        [mouseX, mouseY],
        ([x, y]) => `radial-gradient(300px circle at ${x}px ${y}px, rgba(255,85,0,0.06), transparent 80%)`
    )

    return (
        <motion.figure
            onMouseMove={handleMouseMove}
            className={cn(
                "relative h-full w-[280px] md:w-[400px] cursor-pointer overflow-hidden p-8 md:p-10 transition-all duration-500 group",
                "bg-[#050505] border border-white/[0.04] hover:border-white/[0.1] rounded-[2rem]"
            )}
        >
            {/* Interactive Spotlight Aura */}
            <motion.div 
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: spotlightBg }}
            />

            <div className="relative h-full flex flex-col justify-between z-10">
                {/* Technical Header: Serial Only */}
                <div className="flex justify-end items-start mb-10">
                    <div className="flex flex-col items-end">
                        <span className="text-[7px] font-mono text-white/20 uppercase tracking-[0.4em] mb-1">Log</span>
                        <span className="text-[9px] font-mono text-white/40 tracking-wider">0{serial}/V_SYS</span>
                    </div>
                </div>

                {/* Testimonial Core */}
                <blockquote className="flex-1 mb-10">
                    <p className="text-lg md:text-xl text-white/70 leading-[1.6] font-sans font-light tracking-tight italic group-hover:text-white transition-colors duration-500">
                        &ldquo;{item.text}&rdquo;
                    </p>
                </blockquote>

                {/* Author Identity */}
                <div className="flex items-center gap-5 mt-auto">
                    <div className="relative">
                        <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center bg-white/[0.02] group-hover:border-[#ff5500]/40 group-hover:scale-105 transition-all duration-700 overflow-hidden">
                            <span className="text-[10px] font-title font-bold text-white/30 group-hover:text-white transition-colors">
                                {initials}
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#ff5500]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    </div>
                    
                    <div className="flex flex-col">
                        <figcaption className="text-base md:text-lg font-bold text-white font-title tracking-tight uppercase group-hover:text-[#ff5500] transition-colors duration-500">
                            {item.name}
                        </figcaption>
                        <p className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em] mt-0.5">
                            {item.role}
                        </p>
                    </div>
                </div>
            </div>
        </motion.figure>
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
                <h2 className="font-title font-medium text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.95] tracking-[-0.04em] text-white">
                    {t("title")}{" "}
                    <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                        {t("titleAccent")}
                    </span>
                </h2>
            </div>

            {/* Horizontal Marquee */}
            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden gap-6 md:gap-8">
                <Marquee pauseOnHover className="[--duration:40s] [--gap:1.5rem] md:[--gap:2rem]">
                    {firstRow.map((item, i) => (
                        <ReviewCard key={item.name} item={item} index={i} />
                    ))}
                </Marquee>
                <Marquee reverse pauseOnHover className="[--duration:45s] [--gap:1.5rem] md:[--gap:2rem]">
                    {secondRow.map((item, i) => (
                        <ReviewCard key={item.name} item={item} index={i + firstRow.length} />
                    ))}
                </Marquee>
            </div>
        </section>
    )
}
