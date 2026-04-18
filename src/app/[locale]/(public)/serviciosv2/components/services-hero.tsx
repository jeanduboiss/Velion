"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

export function ServicesHero() {
    const t = useTranslations("servicios.hero")
    const containerRef = useRef<HTMLDivElement>(null)
    const eyebrowRef = useRef<HTMLSpanElement>(null)
    const line1Ref = useRef<HTMLDivElement>(null)
    const line2Ref = useRef<HTMLDivElement>(null)
    const subtitleRef = useRef<HTMLParagraphElement>(null)
    const scrollRef = useRef<HTMLDivElement>(null)
    const lineRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } })
        
        tl.fromTo(eyebrowRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1 }
        )
        .fromTo([line1Ref.current, line2Ref.current],
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.15 },
            "-=0.6"
        )
        .fromTo(lineRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 1 },
            "-=0.5"
        )
        .fromTo(subtitleRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1 },
            "-=0.5"
        )
        .fromTo(scrollRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.8 },
            "-=0.4"
        )
    }, { scope: containerRef })

    return (
        <section 
            ref={containerRef}
            className="relative flex flex-col justify-center overflow-hidden" 
            style={{ minHeight: "100vh" }}
        >
            {/* Grid: headline left · subheadline right */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 px-6 sm:px-12 md:px-16 lg:px-24 pt-32 pb-24">
                {/* Left: heading */}
                <div className="flex flex-col gap-8">
                    {/* Eyebrow */}
                    <div className="overflow-hidden">
                        <span
                            ref={eyebrowRef}
                            className="block font-mono text-xs tracking-widest uppercase text-[#c2210f]"
                        >
                            {t("eyebrow")}
                        </span>
                    </div>

                    <h1 className="font-title font-medium leading-[0.9] tracking-[-0.04em] uppercase text-white">
                        <div className="overflow-hidden pb-2">
                            <div ref={line1Ref} className="text-[clamp(3rem,6vw,5.5rem)]">
                                Ingeniería
                            </div>
                        </div>
                        <div className="overflow-hidden pb-2">
                            <div ref={line2Ref} className="text-[clamp(3rem,6vw,5.5rem)] text-[#a1a1aa]">
                                sin compromisos
                            </div>
                        </div>
                    </h1>

                    {/* Separator line */}
                    <div
                        ref={lineRef}
                        className="h-[2px] bg-[#333333] w-full max-w-md origin-left mt-4"
                    />
                </div>

                {/* Right: Subtitle + Scroll */}
                <div className="flex flex-col gap-12 lg:justify-end lg:items-end lg:pb-4">
                    <p
                        ref={subtitleRef}
                        className="text-[#a1a1aa] text-lg leading-relaxed max-w-[380px] lg:text-right font-sans"
                    >
                        {t("subtitle")}
                    </p>

                    {/* Scroll indicator */}
                    <div
                        ref={scrollRef}
                        className="flex flex-col items-center lg:items-end gap-6"
                    >
                        <span className="font-mono text-[10px] tracking-widest uppercase text-[#a1a1aa]">
                            {t("scrollHint")}
                        </span>
                        <motion.div
                            className="w-[2px] h-16 bg-[#333333] origin-top"
                            animate={{ scaleY: [0, 1, 0], translateY: ["0%", "0%", "100%"] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "circInOut" }}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
