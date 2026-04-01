"use client"

import React, { useMemo, useRef } from "react"
import { useTranslations } from "next-intl"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { cn } from "@/lib/utils"

/* ───────────────── Types ───────────────── */

interface TestimonialItem {
    name: string
    role: string
    text: string
}

/* ───────────────── Review Card (Liquid Glass) ───────────────── */

function ReviewCard({ item }: { item: TestimonialItem }) {
    return (
        <div 
            className="relative w-[350px] md:w-[450px] p-8 md:p-10 rounded-[22px] border border-white/[0.06] flex flex-col justify-between min-h-[240px] shrink-0 group transition-all duration-500 hover:border-[#ff5500]/30"
            style={{
                background: "linear-gradient(165deg, rgba(28,23,30,0.75) 0%, rgba(37,32,41,0.65) 35%, rgba(55,48,62,0.5) 70%, rgba(73,104,169,0.08) 100%)",
                backdropFilter: "blur(20px) saturate(140%)",
                WebkitBackdropFilter: "blur(20px) saturate(140%)",
            }}
        >
            <div className="relative z-10">
                <div className="mb-6 text-[#ff5500]/40 group-hover:text-[#ff5500] transition-colors duration-500">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12C14.017 12.5523 13.5693 13 13.017 13H11.017C10.4647 13 10.017 12.5523 10.017 12V9C10.017 6.79086 11.8079 5 14.017 5H19.017C21.2261 5 23.017 6.79086 23.017 9V15C23.017 18.3137 20.3307 21 17.017 21H14.017ZM4.017 21L4.017 18C4.017 16.8954 4.91243 16 6.017 16H9.017C9.56928 16 10.017 15.5523 10.017 15V9C10.017 8.44772 9.56928 8 9.017 8H5.017C4.46472 8 4.017 8.44772 4.017 9V12C4.017 12.5523 3.56928 13 3.017 13H1.017C0.464722 13 -3.05176e-05 12.5523 -3.05176e-05 12V9C-3.05176e-05 6.79086 1.79083 5 3.99997 5H8.99997C11.2091 5 12.9999 6.79086 12.9999 9V15C12.9999 18.3137 10.3137 21 6.99997 21H4.017Z" />
                    </svg>
                </div>
                <blockquote className="text-lg md:text-xl text-white/90 leading-relaxed font-sans font-light tracking-tight italic">
                    &ldquo;{item.text}&rdquo;
                </blockquote>
            </div>

            <div className="relative z-10 flex items-center gap-4 mt-8">
                <div className="flex flex-col">
                    <span className="text-base font-title font-bold text-white uppercase tracking-tight">
                        {item.name}
                    </span>
                    <span className="text-[10px] font-mono text-[#ff5500] uppercase tracking-[0.2em] mt-1">
                        {item.role}
                    </span>
                </div>
            </div>
        </div>
    )
}

/* ───────────────── Infinite Marquee ───────────────── */

function TestimonialRow({ items, direction = "left", speed = 40 }: { items: TestimonialItem[], direction?: "left" | "right", speed?: number }) {
    return (
        <div className="flex overflow-hidden w-full">
            <motion.div 
                className="flex gap-6 md:gap-8 py-4 pr-6 md:pr-8"
                animate={{
                    x: direction === "left" ? [0, -1000] : [-1000, 0]
                }}
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: speed,
                        ease: "linear",
                    }
                }}
            >
                {[...items, ...items, ...items].map((item, i) => (
                    <ReviewCard key={`${item.name}-${i}`} item={item} />
                ))}
            </motion.div>
        </div>
    )
}

/* ═══════════════════════════ Main ═══════════════════════════ */

export function Testimonials() {
    const t = useTranslations("home.testimonials")
    const containerRef = useRef<HTMLElement>(null)
    
    const items = useMemo(() => {
        const raw = t.raw("items")
        return Array.isArray(raw) ? (raw as TestimonialItem[]) : []
    }, [t])

    const half = Math.ceil(items.length / 2)
    const row1 = items.slice(0, half)
    const row2 = items.slice(half)

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    const orb1Y = useTransform(scrollYProgress, [0, 1], [-100, 100])
    const orb2Y = useTransform(scrollYProgress, [0, 1], [100, -100])
    const smoothOrb1Y = useSpring(orb1Y, { stiffness: 100, damping: 30 })
    const smoothOrb2Y = useSpring(orb2Y, { stiffness: 100, damping: 30 })

    if (!items.length) return null

    return (
        <section 
            ref={containerRef}
            id="testimonials-section" 
            className="relative pt-32 pb-48 md:pt-64 md:pb-72 overflow-hidden"
            style={{
                // El fondo de la sección ahora es un gradiente que funde suavemente al negro
                background: "linear-gradient(to bottom, transparent, #000000 20%, #000000 100%)"
            }}
        >
            {/* Background Animated Orbs */}
            <motion.div 
                className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-[#ff5500]/[0.04] blur-[140px] rounded-full pointer-events-none z-0"
                style={{ y: smoothOrb1Y }}
            />
            <motion.div 
                className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-[#4968a9]/[0.03] blur-[120px] rounded-full pointer-events-none z-0"
                style={{ y: smoothOrb2Y }}
            />

            <div className="container mx-auto max-w-7xl px-6 md:px-12 relative z-20">
                
                {/* Header: Velion Signature */}
                <div className="flex flex-col items-center text-center mb-24">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-6 h-[1px] bg-[#ff5500]" />
                        <span className="text-[11px] font-medium tracking-[0.4em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                        <div className="w-6 h-[1px] bg-[#ff5500]" />
                    </div>
                    <h2 className="font-title font-medium text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-white">
                        Qué opinan <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">nuestros clientes</span>
                    </h2>
                    <p className="mt-8 font-sans text-base text-white/30 max-w-xl leading-relaxed">
                        {t("socialProof")}
                    </p>
                </div>
            </div>

            {/* Scrolling Testimonials */}
            <div className="relative z-20 flex flex-col gap-8 md:gap-12">
                <TestimonialRow items={row1} direction="left" speed={50} />
                <TestimonialRow items={row2} direction="right" speed={60} />
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-30 pointer-events-none" />
        </section>
    )
}
