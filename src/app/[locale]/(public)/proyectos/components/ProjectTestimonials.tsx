"use client"

import React, { useMemo } from "react"
import { useTranslations } from "next-intl"
import { motion } from "framer-motion"

/* ───────────────── Types ───────────────── */

interface TestimonialItem {
    name: string
    role: string
    text: string
}

/* ───────────────── Card ───────────────── */

function ReviewCard({ item }: { item: TestimonialItem }) {
    return (
        <div className="relative w-[300px] md:w-[380px] p-6 md:p-8 rounded-2xl flex flex-col gap-4 shrink-0 border border-white/[0.12] bg-white/[0.05] backdrop-blur-sm">
            {/* Quote mark */}
            <span className="text-[#ff5500]/50 text-3xl font-serif leading-none select-none">&ldquo;</span>

            <p className="text-sm md:text-base text-white/90 leading-relaxed font-normal">
                {item.text}
            </p>

            <div className="mt-auto pt-4 border-t border-white/[0.1]">
                <span className="block font-title font-semibold text-white text-[15px] uppercase tracking-tight">
                    {item.name}
                </span>
                <span className="block text-[11px] font-mono text-[#ff5500] uppercase tracking-[0.2em] mt-0.5">
                    {item.role}
                </span>
            </div>
        </div>
    )
}

/* ───────────────── Marquee Row (pure CSS) ───────────────── */

const GAP = 20 // px

function MarqueeRow({
    items,
    reverse = false,
    duration = 50,
}: {
    items: TestimonialItem[]
    reverse?: boolean
    duration?: number
}) {
    // Use 6 copies so total content width >> any viewport (seamless at -50%)
    const repeated = useMemo(
        () => Array.from({ length: 6 }, () => items).flat(),
        [items]
    )

    return (
        <div
            className="overflow-hidden w-full"
            style={{
                maskImage:
                    "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
                WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
        >
            <div
                style={{
                    display: "flex",
                    gap: `${GAP}px`,
                    width: "max-content",
                    animation: `${reverse ? "marqueeReverse" : "marqueeForward"} ${duration}s linear infinite`,
                    willChange: "transform",
                    paddingBlock: "10px",
                }}
            >
                {repeated.map((item, i) => (
                    <ReviewCard key={`${item.name}-${i}`} item={item} />
                ))}
            </div>
        </div>
    )
}

/* ═══════════════════════════ Main ═══════════════════════════ */

export function ProjectTestimonials() {
    const t = useTranslations("home.testimonials")

    const items = useMemo(() => {
        const raw = t.raw("items")
        return Array.isArray(raw) ? (raw as TestimonialItem[]) : []
    }, [t])

    const half = Math.ceil(items.length / 2)
    const row1 = items.slice(0, half)
    const row2 = items.slice(half)

    if (!items.length) return null

    return (
        <>
            {/* CSS keyframes — GPU-accelerated, no JS overhead */}
            <style>{`
                @keyframes marqueeForward {
                    from { transform: translateX(0); }
                    to   { transform: translateX(-50%); }
                }
                @keyframes marqueeReverse {
                    from { transform: translateX(-50%); }
                    to   { transform: translateX(0); }
                }
            `}</style>

            <section
                id="testimonials-section"
                className="relative pt-24 pb-40 md:pt-36 md:pb-64 overflow-hidden"
            >
                {/* Subtle radial glow — static, no animation */}
                <div
                    aria-hidden
                    className="absolute inset-0 pointer-events-none z-0"
                    style={{
                        background:
                            "radial-gradient(ellipse 70% 50% at 50% 90%, rgba(255,85,0,0.05) 0%, transparent 70%)",
                    }}
                />

                {/* Header — one-shot entrance, not looping */}
                <motion.div
                    className="container mx-auto max-w-7xl px-6 md:px-12 relative z-20 flex flex-col items-center text-center mb-16 md:mb-24"
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-5 h-px bg-[#ff5500]" />
                        <span className="text-[11px] font-medium tracking-[0.4em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                        <div className="w-5 h-px bg-[#ff5500]" />
                    </div>

                    <h2 className="font-title font-medium text-[clamp(2.2rem,4.5vw,4rem)] leading-[0.9] tracking-[-0.04em] text-white">
                        Qué opinan{" "}
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            nuestros clientes
                        </span>
                    </h2>

                    <p className="mt-6 font-sans text-sm text-white/30 max-w-md leading-relaxed">
                        {t("socialProof")}
                    </p>
                </motion.div>

                {/* Marquee tracks */}
                <div className="relative z-20 flex flex-col gap-5">
                    <MarqueeRow items={row1} duration={100} />
                    <MarqueeRow items={row2} reverse duration={120} />
                </div>

                {/* Fade to black — kept exactly as before */}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-30 pointer-events-none" />
            </section>
        </>
    )
}
