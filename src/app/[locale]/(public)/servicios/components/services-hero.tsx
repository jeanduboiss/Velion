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
        <section className="relative min-h-screen flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 pt-32 pb-24 overflow-hidden">

            {/* Orbs estáticos — sin animaciones JS */}
            <div className="absolute top-[15%] right-[5%] w-[700px] h-[700px] rounded-full bg-[#ff5500]/[0.05] blur-[180px] pointer-events-none" />
            <div className="absolute bottom-[5%] left-[0%] w-[500px] h-[500px] rounded-full bg-[#4968a9]/[0.04] blur-[150px] pointer-events-none" />

            {/* Contenido */}
            <div className="relative z-10 max-w-7xl w-full">
                {/* Eyebrow */}
                <div className="overflow-hidden mb-10">
                    <span
                        ref={eyebrowRef}
                        className="block font-mono text-[10px] tracking-[0.5em] uppercase text-[#ff5500] opacity-0"
                    >
                        {t("eyebrow")}
                    </span>
                </div>

                {/* Heading — clip overflow para animación limpia */}
                <h1 className="font-title leading-[0.86] tracking-[-0.03em] text-white mb-6">
                    <div className="overflow-hidden">
                        <div ref={line1Ref} className="text-[clamp(3.5rem,9vw,8.5rem)] opacity-0">
                            {t("title")}
                        </div>
                    </div>
                    <div className="overflow-hidden">
                        <div
                            ref={line2Ref}
                            className="text-[clamp(3.5rem,9vw,8.5rem)] opacity-0 text-transparent bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text"
                        >
                            {t("titleAccent")}
                        </div>
                    </div>
                </h1>

                {/* Separator line */}
                <div
                    ref={lineRef}
                    className="h-px bg-white/10 max-w-sm mb-10"
                    style={{ transform: "scaleX(0)", transformOrigin: "left" }}
                />

                {/* Subtitle */}
                <p
                    ref={subtitleRef}
                    className="text-white/40 text-xl md:text-2xl max-w-lg leading-relaxed font-light opacity-0"
                >
                    {t("subtitle")}
                </p>
            </div>

            {/* Scroll indicator */}
            <div
                ref={scrollRef}
                className="absolute bottom-10 right-8 md:right-16 lg:right-24 flex flex-col items-center gap-4 opacity-0"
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
        </section>
    )
}
