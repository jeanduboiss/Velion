"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { useTranslations } from "next-intl"

export function ProcessHero() {
    const t = useTranslations("home.process")
    const containerRef = useRef<HTMLDivElement>(null)
    const titleRef = useRef<HTMLHeadingElement>(null)
    const subtitleRef = useRef<HTMLParagraphElement>(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline()
            
            tl.from(titleRef.current, {
                y: 100,
                opacity: 0,
                duration: 1.2,
                ease: "expo.out",
                delay: 0.5
            })
            .from(subtitleRef.current, {
                y: 40,
                opacity: 0,
                duration: 1,
                ease: "expo.out"
            }, "-=0.8")
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section 
            ref={containerRef}
            className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-6 pt-32"
        >
            <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-[1px] bg-[#ff5500]" />
                <span className="text-[12px] font-medium tracking-[0.4em] uppercase text-[#ff5500]">
                    Velion_Methodology
                </span>
                <div className="w-8 h-[1px] bg-[#ff5500]" />
            </div>

            <h1 
                ref={titleRef}
                className="font-title font-medium text-[clamp(3.5rem,8vw,8rem)] leading-[0.85] tracking-[-0.05em] text-white max-w-5xl mb-10"
            >
                {t("titlePrefix")}{" "}
                <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                    {t("titleAccent")}
                </span>
            </h1>

            <p 
                ref={subtitleRef}
                className="font-sans text-lg md:text-xl text-white/40 max-w-2xl leading-relaxed"
            >
                {t("subtitle")}
            </p>

            {/* Down Arrow Hint */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
                    <path d="M7 13L12 18L17 13M7 6L12 11L17 6" />
                </svg>
            </div>
        </section>
    )
}
