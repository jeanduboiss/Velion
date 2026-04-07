"use client"

import { useRef, useLayoutEffect } from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import gsap from "gsap"

const EASE_OUT = [0.16, 1, 0.3, 1] as const

export function ServicesHero() {
    const t = useTranslations("servicios.hero")
    const eyebrowRef = useRef<HTMLSpanElement>(null)
    const line1Ref = useRef<HTMLDivElement>(null)
    const line2Ref = useRef<HTMLDivElement>(null)
    const subtitleRef = useRef<HTMLParagraphElement>(null)
    const scrollRef = useRef<HTMLDivElement>(null)
    const lineRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.timeline({ defaults: { ease: "power4.out" } })
                .fromTo(eyebrowRef.current,
                    { opacity: 0, y: 14, letterSpacing: "1em" },
                    { opacity: 1, y: 0, letterSpacing: "0.5em", duration: 1.3 }
                )
                .fromTo([line1Ref.current, line2Ref.current],
                    { opacity: 0, yPercent: 110 },
                    { opacity: 1, yPercent: 0, duration: 1.1, stagger: 0.12 },
                    "-=0.8"
                )
                .fromTo(lineRef.current,
                    { scaleX: 0, transformOrigin: "left" },
                    { scaleX: 1, duration: 0.9 },
                    "-=0.5"
                )
                .fromTo(subtitleRef.current,
                    { opacity: 0, y: 22 },
                    { opacity: 1, y: 0, duration: 0.9 },
                    "-=0.5"
                )
                .fromTo(scrollRef.current,
                    { opacity: 0 },
                    { opacity: 1, duration: 0.6 },
                    "-=0.2"
                )
        })

        return () => ctx.revert()
    }, [])

    return (
        <section className="relative flex flex-col justify-center overflow-hidden" style={{ minHeight: "100vh" }}>

            {/* Orbs estáticos */}
            <div className="absolute top-[15%] right-[5%] w-[700px] h-[700px] rounded-full bg-[#ff5500]/[0.05] blur-[180px] pointer-events-none" />
            <div className="absolute bottom-[5%] left-[0%] w-[500px] h-[500px] rounded-full bg-[#4968a9]/[0.04] blur-[150px] pointer-events-none" />

            {/* Grid: headline left · subheadline right */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 px-5 sm:px-8 md:px-12 lg:px-16 pt-24 md:pt-16 lg:pt-0 pb-20 lg:pb-24">
                {/* Left: heading */}
                <div className="flex flex-col gap-6">
                    {/* Eyebrow */}
                    <div className="overflow-hidden">
                        <span
                            ref={eyebrowRef}
                            className="block font-mono text-[10px] tracking-[0.5em] uppercase text-[#ff5500] opacity-0"
                        >
                            {t("eyebrow")}
                        </span>
                    </div>

                    <h1 className="font-title font-medium leading-[0.92] tracking-[-0.04em] uppercase">
                        <div className="overflow-hidden">
                            <div ref={line1Ref} className="text-[clamp(2.6rem,5vw,4.6rem)] opacity-0 text-white">
                                Ingeniería
                            </div>
                        </div>
                        <div className="overflow-hidden">
                            <div
                                ref={line2Ref}
                                className="text-[clamp(2.6rem,5vw,4.6rem)] opacity-0 font-serif italic font-normal text-transparent bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text"
                            >
                                sin compromisos
                            </div>
                        </div>
                    </h1>

                    {/* Separator line */}
                    <div
                        ref={lineRef}
                        className="h-px bg-white/10 w-full max-w-sm"
                        style={{ transform: "scaleX(0)", transformOrigin: "left" }}
                    />
                </div>

                {/* Right: Subtitle + Scroll */}
                <div className="flex flex-col gap-8 lg:justify-end lg:items-end lg:pb-1">
                    <p
                        ref={subtitleRef}
                        className="text-white/55 text-[15px] leading-relaxed max-w-[280px] sm:max-w-[340px] lg:text-right font-sans opacity-0"
                    >
                        {t("subtitle")}
                    </p>

                    {/* Scroll indicator */}
                    <div
                        ref={scrollRef}
                        className="flex flex-col items-center gap-4 opacity-0"
                    >
                        <span className="font-mono text-[9px] tracking-[0.4em] uppercase text-white/20 [writing-mode:vertical-rl]">
                            {t("scrollHint")}
                        </span>
                        <motion.div
                            className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent"
                            animate={{ scaleY: [1, 0.3, 1], opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
