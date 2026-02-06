"use client"

import { useState, useRef, useEffect, useMemo, useCallback } from "react"
import { useTranslations } from "next-intl"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function Process() {
    const t = useTranslations("home.process")
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
    const sectionRef = useRef<HTMLElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)

    // Memoizar valores derivados para evitar recalculaciones
    const steps = useMemo(() => t.raw("steps") as Array<{ mainHeading: string; subHeading: string; description: string }>, [t])
    const titleUnderline = useMemo(() => t("titleUnderline"), [t])
    const titleRest = useMemo(() => t("title").replace(new RegExp(`^${titleUnderline}\\s*`, "i"), "").trim() || t("title"), [t, titleUnderline])

    const activeIndex = hoveredIndex !== null ? hoveredIndex : 0

    // Estabilizar callbacks
    const handleMouseEnter = useCallback((index: number) => setHoveredIndex(index), [])
    const handleMouseLeave = useCallback(() => setHoveredIndex(null), [])

    useEffect(() => {
        if (!sectionRef.current || !contentRef.current) return
        const ctx = gsap.context(() => {
            gsap.fromTo(
                contentRef.current,
                { opacity: 0, y: -40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse",
                    },
                }
            )
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 md:px-8 md:py-28"
            style={{
                background: "linear-gradient(180deg, #3d2010 0%, #352018 18%, #2a1c18 38%, #231a18 60%, #1c171e 85%, #1c171e 100%)",
            }}
            aria-labelledby="process-heading"
        >
            <div ref={contentRef} className="container mx-auto max-w-6xl">
                <header className="mb-12 grid grid-cols-1 gap-6 md:mb-16 md:grid-cols-2 md:items-end md:gap-8">
                    <div>
                        <h2
                            id="process-heading"
                            className="font-title inline-block text-3xl font-normal uppercase tracking-tight text-white sm:text-4xl md:text-5xl"
                            style={{ letterSpacing: "-0.04em" }}
                        >
                            <span className="relative inline-block uppercase">
                                {titleUnderline}
                                <span
                                    className="absolute -bottom-1 left-0 h-px w-full bg-white/90"
                                    aria-hidden
                                />
                            </span>{" "}
                            <span className="uppercase text-white/95">{titleRest}</span>
                        </h2>
                    </div>
                    <p className="font-sans text-base font-light leading-relaxed text-white/70 md:text-right md:text-lg">
                        {t("subtitle")}
                    </p>
                </header>

                <div
                    className="flex gap-3 sm:gap-4"
                    role="list"
                    aria-label={t("title")}
                    onMouseLeave={handleMouseLeave}
                >
                    {steps.map((step, index) => {
                        const isActive = activeIndex === index
                        return (
                            <div
                                key={`${step.mainHeading}-${index}`}
                                role="listitem"
                                onMouseEnter={() => handleMouseEnter(index)}
                                className={`flex shrink-0 overflow-hidden rounded-2xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    isActive
                                        ? "min-w-0 flex-[1_1_48%] sm:flex-[1_1_50%]"
                                        : "min-w-[72px] flex-[0_0_18%] sm:min-w-0 sm:flex-[0_0_calc(16.5%)]"
                                }`}
                                style={{ minHeight: "320px" }}
                            >
                                <div
                                    className={`flex h-full w-full flex-col rounded-2xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                        isActive ? "bg-[#0d0d0d]" : "cursor-pointer bg-[#0a0a0a] hover:bg-[#0f0f0f]"
                                    }`}
                                    style={{
                                        boxShadow: isActive
                                            ? "inset 3px 3px 6px rgba(0,0,0,0.4), inset -3px -3px 6px rgba(255,255,255,0.02)"
                                            : "inset 2px 2px 4px rgba(0,0,0,0.5), inset -2px -2px 4px rgba(255,255,255,0.015)",
                                    }}
                                >
                                    <div className="flex items-center justify-between px-4 py-3 sm:px-5 sm:py-4">
                                        <span
                                            className={`font-title text-xl font-normal uppercase tracking-tight transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-2xl ${
                                                isActive ? "text-white" : "text-white/70"
                                            }`}
                                            style={{ letterSpacing: "-0.04em" }}
                                        >
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                    </div>

                                    <div className="relative flex h-[calc(320px-3.5rem)] flex-col sm:h-[calc(320px-4rem)]">
                                        {isActive ? (
                                            <div className="flex flex-1 flex-col p-4 sm:p-5">
                                                <h3
                                                    className="font-title text-lg font-normal uppercase tracking-tight text-white sm:text-xl md:text-2xl"
                                                    style={{ letterSpacing: "-0.04em" }}
                                                >
                                                    {step.mainHeading}
                                                </h3>
                                                <p className="mt-1 font-sans text-sm font-semibold text-white/90 sm:text-base">
                                                    {step.subHeading}
                                                </p>
                                                <p className="mt-4 flex-1 font-sans text-sm font-light leading-relaxed text-white/80">
                                                    {step.description}
                                                </p>
                                            </div>
                                        ) : (
                                            <span
                                                className="absolute inset-0 flex items-center justify-center font-title text-7xl font-normal uppercase tracking-tight text-white/[0.05] sm:text-8xl md:text-9xl"
                                                style={{ letterSpacing: "-0.04em" }}
                                                aria-hidden
                                            >
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
