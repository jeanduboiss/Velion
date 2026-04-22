"use client"

import { useRef } from "react"
import { useTranslations } from "next-intl"
import { Code2, LayoutDashboard, Smartphone, Workflow, Palette } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ServiceBento, type ServiceFeature } from "@/components/sections/service-bento"

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger)

interface ServiceItem {
    title: string
    description: string
    features: ServiceFeature[]
}

const SERVICE_ICONS: readonly LucideIcon[] = [
    Code2,
    LayoutDashboard,
    Smartphone,
    Workflow,
    Palette,
] as const

const N = 5

export function WhatWeDo() {
    const t = useTranslations("home.whatWeDo")
    const services = t.raw("services") as ServiceItem[]

    const sectionRef = useRef<HTMLElement>(null)
    const bentoRefs = useRef<(HTMLDivElement | null)[]>([])
    const dotRefs = useRef<(HTMLButtonElement | null)[]>([])
    const activeIndexRef = useRef(0)

    useGSAP(
        () => {
            if (!sectionRef.current) return

            const mm = gsap.matchMedia()

            mm.add(
                {
                    isDesktop: "(min-width: 768px)",
                    reduceMotion: "(prefers-reduced-motion: reduce)",
                },
                (context) => {
                    const { isDesktop, reduceMotion } = context.conditions as {
                        isDesktop: boolean
                        reduceMotion: boolean
                    }

                    if (!isDesktop) return

                    const fadeDur = reduceMotion ? 0 : 0.5

                    // Set initial states — first bento visible, rest hidden
                    bentoRefs.current.forEach((el, i) => {
                        if (!el) return
                        gsap.set(el, {
                            autoAlpha: i === 0 ? 1 : 0,
                        })
                    })

                    activeIndexRef.current = 0

                    const updateActiveBento = (newIndex: number) => {
                        if (newIndex === activeIndexRef.current) return
                        const prev = activeIndexRef.current
                        activeIndexRef.current = newIndex

                        const prevEl = bentoRefs.current[prev]
                        const nextEl = bentoRefs.current[newIndex]

                        // Crossfade puro, sin movimiento ni scale (evita mareo sobre glass)
                        if (prevEl) {
                            gsap.to(prevEl, {
                                autoAlpha: 0,
                                duration: fadeDur,
                                ease: "sine.inOut",
                                overwrite: "auto",
                            })
                        }
                        if (nextEl) {
                            gsap.to(nextEl, {
                                autoAlpha: 1,
                                duration: fadeDur,
                                ease: "sine.inOut",
                                overwrite: "auto",
                            })
                        }

                        dotRefs.current.forEach((dot, i) => {
                            if (!dot) return
                            const isActive = i === newIndex
                            gsap.to(dot, {
                                backgroundColor: isActive
                                    ? "#ff5500"
                                    : "rgba(255,255,255,0.15)",
                                scale: isActive ? 1.4 : 1,
                                duration: reduceMotion ? 0 : 0.25,
                                ease: "sine.inOut",
                                overwrite: "auto",
                            })
                            dot.setAttribute("aria-current", isActive ? "step" : "false")
                        })
                    }

                    // Scroll por bento: 55vh cada uno (más compacto que 1 viewport)
                    const perBento = window.innerHeight * 0.55
                    const st = ScrollTrigger.create({
                        trigger: sectionRef.current,
                        start: "top top",
                        end: `+=${perBento * (N - 1)}`,
                        pin: true,
                        pinSpacing: true,
                        pinType: "transform",
                        anticipatePin: 1,
                        snap: {
                            snapTo: 1 / (N - 1),
                            duration: { min: 0.2, max: 0.4 },
                            delay: 0.03,
                            ease: "power2.inOut",
                        },
                        onUpdate: (self) => {
                            const newIndex = Math.round(self.progress * (N - 1))
                            updateActiveBento(newIndex)
                        },
                        onRefresh: (self) => {
                            // Sync visible bento to current scroll position after refresh/remount
                            const idx = Math.max(
                                0,
                                Math.min(N - 1, Math.round(self.progress * (N - 1))),
                            )
                            bentoRefs.current.forEach((el, i) => {
                                if (!el) return
                                gsap.set(el, {
                                    autoAlpha: i === idx ? 1 : 0,
                                })
                            })
                            dotRefs.current.forEach((dot, i) => {
                                if (!dot) return
                                const isActive = i === idx
                                gsap.set(dot, {
                                    backgroundColor: isActive
                                        ? "#ff5500"
                                        : "rgba(255,255,255,0.15)",
                                    scale: isActive ? 1.4 : 1,
                                })
                                dot.setAttribute(
                                    "aria-current",
                                    isActive ? "step" : "false",
                                )
                            })
                            activeIndexRef.current = idx
                        },
                    })


                    return () => {
                        st.kill()
                        bentoRefs.current.forEach((el) => {
                            if (el) gsap.set(el, { clearProps: "all" })
                        })
                        dotRefs.current.forEach((dot) => {
                            if (dot) gsap.set(dot, { clearProps: "all" })
                        })
                        activeIndexRef.current = 0
                    }
                },
            )
        },
        { scope: sectionRef },
    )

    return (
        <section
            ref={sectionRef}
            id="what-we-do-section"
            className="relative min-h-screen"
        >
            <div className="h-full max-w-[1600px] mx-auto px-6 md:px-8 lg:px-20 pt-20 md:pt-32 pb-20 flex flex-col">
                {/* Section header */}
                <div className="mb-10 md:mb-14 shrink-0">
                    <div className="flex items-center gap-3 mb-5 md:mb-6">
                        <div className="w-5 h-px bg-[#ff5500]" />
                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                    </div>
                    <h2 className="font-title font-medium text-[clamp(2rem,5vw,4rem)] leading-[0.95] tracking-[-0.04em] text-white max-w-[680px]">
                        {t("headline")}{" "}
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            {t("headlineAccent")}
                        </span>
                    </h2>
                    <p className="text-base md:text-xl text-white/50 leading-relaxed max-w-md mt-5 md:mt-6">
                        {t("subtitle")}
                    </p>
                </div>

                {/* Bentos + dot indicator */}
                <div className="flex-1 flex flex-col lg:flex-row gap-8 lg:gap-6 items-start min-h-0">
                    {/* Bento stack area */}
                    <div className="relative flex-1 w-full">
                        {/* Mobile: stack vertical (all visible) */}
                        <div className="flex flex-col gap-12 lg:hidden">
                            {services.map((service, i) => (
                                <ServiceBento
                                    key={i}
                                    index={i}
                                    title={service.title}
                                    description={service.description}
                                    Icon={SERVICE_ICONS[i] ?? Code2}
                                    features={service.features}
                                />
                            ))}
                        </div>

                        {/* Desktop: absolute overlay (controlled by GSAP) */}
                        <div className="hidden lg:block relative w-full">
                            {services.map((service, i) => (
                                <div
                                    key={i}
                                    ref={(el) => {
                                        bentoRefs.current[i] = el
                                    }}
                                    className="w-full"
                                    style={{
                                        position: i === 0 ? "relative" : "absolute",
                                        inset: i === 0 ? undefined : 0,
                                        opacity: i === 0 ? 1 : 0,
                                        visibility: i === 0 ? "visible" : "hidden",
                                    }}
                                >
                                    <ServiceBento
                                        index={i}
                                        title={service.title}
                                        description={service.description}
                                        Icon={SERVICE_ICONS[i] ?? Code2}
                                        features={service.features}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Dot indicator — desktop only */}
                    <div
                        className="hidden lg:flex flex-col items-center gap-3 py-2 shrink-0"
                        role="tablist"
                        aria-label={t("eyebrow")}
                    >
                        {services.map((service, i) => (
                            <button
                                key={i}
                                ref={(el) => {
                                    dotRefs.current[i] = el
                                }}
                                role="tab"
                                aria-label={service.title}
                                aria-current={i === 0 ? "step" : "false"}
                                className="w-2 h-2 rounded-full transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5500] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                                style={{
                                    backgroundColor: i === 0 ? "#ff5500" : "rgba(255,255,255,0.15)",
                                    transform: i === 0 ? "scale(1.4)" : "scale(1)",
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
