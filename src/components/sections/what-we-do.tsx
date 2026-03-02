"use client"

import React, { useLayoutEffect, useRef, useState, useMemo, memo } from "react"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
    Code2,
    Cloud,
    Smartphone,
    MessageSquare,
    Workflow,
    PenTool,
    Megaphone,
    ArrowRight,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

/* ───────────────── Constants ───────────────── */

const SERVICES_META: { icon: LucideIcon; color: string }[] = [
    { icon: Code2, color: "from-orange-500 to-amber-400" },
    { icon: Cloud, color: "from-blue-500 to-cyan-400" },
    { icon: Smartphone, color: "from-pink-500 to-rose-400" },
    { icon: MessageSquare, color: "from-indigo-500 to-purple-400" },
    { icon: Workflow, color: "from-emerald-500 to-green-400" },
    { icon: PenTool, color: "from-amber-500 to-yellow-400" },
    { icon: Megaphone, color: "from-teal-500 to-cyan-400" },
]

const GLOW_STYLE = {
    background:
        "radial-gradient(circle, rgba(255,85,0,0.4) 0%, rgba(255,85,0,0.05) 70%)",
} as const

const NOISE_STYLE = {
    backgroundImage:
        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
    backgroundRepeat: "repeat",
    backgroundSize: "180px 180px",
} as const

interface ServiceItem {
    title: string
    description: string
    solves: string
    forWhom: string
    impact: string
}

interface Labels {
    solves: string
    forWhom: string
    impact: string
}

/* ═══════════════════════════ Main Component ═══════════════════════════ */

export function WhatWeDo() {
    const t = useTranslations("home.whatWeDo")
    const params = useParams()
    const locale = (params?.locale as string) || "es"

    const services = useMemo(() => t.raw("services") as ServiceItem[], [t])
    const labels = useMemo<Labels>(
        () => ({
            solves: t("labels.solves"),
            forWhom: t("labels.forWhom"),
            impact: t("labels.impact"),
        }),
        [t],
    )

    const containerRef = useRef<HTMLDivElement>(null)
    const mobileSwipeRef = useRef<HTMLDivElement>(null)
    const [activeService, setActiveService] = useState(0)
    const [activeMobileSlide, setActiveMobileSlide] = useState(0)
    const activeMobileRef = useRef(0)

    // Keep ref in sync for use inside native listeners
    activeMobileRef.current = activeMobileSlide

    // Mobile swipe: native listeners with { passive: false } to allow preventDefault
    useLayoutEffect(() => {
        const el = mobileSwipeRef.current
        if (!el) return

        let startX = 0
        let startY = 0
        let direction: "h" | "v" | null = null
        const LOCK_THRESHOLD = 8
        const SWIPE_MIN = 50

        const onTouchStart = (e: TouchEvent) => {
            startX = e.touches[0].clientX
            startY = e.touches[0].clientY
            direction = null
        }

        const onTouchMove = (e: TouchEvent) => {
            if (direction === "v") return // vertical — let browser scroll
            const dx = Math.abs(e.touches[0].clientX - startX)
            const dy = Math.abs(e.touches[0].clientY - startY)

            if (!direction && (dx > LOCK_THRESHOLD || dy > LOCK_THRESHOLD)) {
                direction = dx > dy ? "h" : "v"
            }

            if (direction === "h") {
                e.preventDefault() // block vertical scroll during horizontal swipe
            }
        }

        const onTouchEnd = (e: TouchEvent) => {
            if (direction !== "h") return
            const delta = startX - e.changedTouches[0].clientX
            if (Math.abs(delta) < SWIPE_MIN) return

            const count = services.length
            const prev = activeMobileRef.current
            const next = delta > 0
                ? Math.min(prev + 1, count - 1)
                : Math.max(prev - 1, 0)
            if (next !== prev) setActiveMobileSlide(next)
        }

        el.addEventListener("touchstart", onTouchStart, { passive: true })
        el.addEventListener("touchmove", onTouchMove, { passive: false })
        el.addEventListener("touchend", onTouchEnd, { passive: true })

        return () => {
            el.removeEventListener("touchstart", onTouchStart)
            el.removeEventListener("touchmove", onTouchMove)
            el.removeEventListener("touchend", onTouchEnd)
        }
    }, [services.length])

    // Desktop: ScrollTrigger per-section toggle
    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger)
        setActiveService(0)

        const mm = window.matchMedia("(min-width: 768px)")
        if (!mm.matches) return

        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: containerRef.current,
                start: "top bottom",
                onEnter: () => ScrollTrigger.refresh(),
                onEnterBack: () => ScrollTrigger.refresh(),
            })

            const sections = gsap.utils.toArray<HTMLElement>(
                ".service-item-desktop",
            )
            sections.forEach((section, i) => {
                ScrollTrigger.create({
                    trigger: section,
                    start: "top 50%",
                    end: "bottom 50%",
                    invalidateOnRefresh: true,
                    onToggle: (self) => {
                        if (self.isActive) setActiveService(i)
                    },
                })
            })
            setTimeout(() => ScrollTrigger.refresh(), 100)
        }, containerRef)

        return () => ctx.revert()
    }, [locale])

    const ActiveIcon = SERVICES_META[activeService]?.icon ?? Code2
    const activeTitle = services[activeService]?.title ?? ""
    const activeNum = String(activeService + 1).padStart(2, "0")

    return (
        <section ref={containerRef} className="relative bg-black">
            {/* ══════════════ Mobile: horizontal swipe showcase ══════════════ */}
            <div
                ref={mobileSwipeRef}
                className="md:hidden"
            >
                {/* ── Header ── */}
                <div className="pt-6 pb-3 px-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                    </div>
                    <h2 className="font-title font-medium text-[clamp(2rem,6vw,3rem)] leading-[0.95] tracking-[-0.04em] text-white">
                        {t("headline")}
                        <br />
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            {t("headlineAccent")}
                        </span>
                    </h2>
                    <p className="mt-4 text-[14px] text-white/40 leading-relaxed">
                        {t("subtitle")}
                    </p>
                </div>

                {/* ── Swipeable service slides ── */}
                <div className="relative min-h-[400px] overflow-hidden">
                    {/* Background glow */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        <div
                            className="absolute top-[28%] left-[15%] w-[280px] h-[280px] rounded-full blur-[110px] opacity-[0.06]"
                            style={{
                                background:
                                    "radial-gradient(circle, rgba(255,85,0,0.7), transparent)",
                            }}
                        />
                    </div>

                    {/* Noise texture */}
                    <div
                        className="absolute inset-0 opacity-[0.025] pointer-events-none"
                        style={NOISE_STYLE}
                    />

                    {/* Slides — all rendered, only active visible */}
                    {services.map((service, i) => {
                        const Icon = SERVICES_META[i]?.icon ?? Code2
                        const num = String(i + 1).padStart(2, "0")
                        const isActive = activeMobileSlide === i

                        return (
                            <div
                                key={i}
                                className="absolute inset-0 flex flex-col justify-start px-7 pt-4"
                                style={{
                                    opacity: isActive ? 1 : 0,
                                    transform: isActive
                                        ? "translateX(0)"
                                        : i > activeMobileSlide
                                          ? "translateX(40px)"
                                          : "translateX(-40px)",
                                    transition:
                                        "opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1), transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                                    pointerEvents: isActive
                                        ? "auto"
                                        : "none",
                                }}
                            >
                                {/* Ghost number watermark */}
                                <span
                                    className="absolute top-2 right-4 font-title font-medium select-none pointer-events-none leading-none"
                                    style={{
                                        fontSize: "9rem",
                                        color: "rgba(255,85,0,0.025)",
                                    }}
                                >
                                    {num}
                                </span>

                                {/* Icon badge */}
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                                    style={{
                                        background: "rgba(255,85,0,0.08)",
                                        border: "1px solid rgba(255,85,0,0.15)",
                                        boxShadow:
                                            "0 0 32px rgba(255,85,0,0.06)",
                                    }}
                                >
                                    <Icon className="w-6 h-6 text-[#ff5500]" />
                                </div>

                                {/* Title */}
                                <h3 className="font-title font-medium text-[2.1rem] leading-[1.02] tracking-[-0.035em] text-white mb-4 max-w-[320px]">
                                    {service.title}
                                </h3>

                                {/* Accent divider */}
                                <div className="w-9 h-[2px] bg-[#ff5500]/45 mb-4" />

                                {/* Description */}
                                <p className="text-[15px] text-white/40 leading-[1.75] max-w-[300px]">
                                    {service.description}
                                </p>

                                {/* Key details */}
                                <div className="mt-5 flex flex-col gap-3">
                                    <div className="flex items-start gap-3">
                                        <ArrowRight className="w-4 h-4 mt-[3px] text-[#ff5500]/60 flex-shrink-0" />
                                        <p className="text-[13px] text-white/28 leading-relaxed">
                                            {service.solves}
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <ArrowRight className="w-4 h-4 mt-[3px] text-[#ff5500]/60 flex-shrink-0" />
                                        <p className="text-[13px] text-white/28 leading-relaxed">
                                            {service.forWhom}
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <ArrowRight className="w-4 h-4 mt-[3px] text-[#ff5500]/60 flex-shrink-0" />
                                        <p className="text-[13px] text-white/28 leading-relaxed">
                                            {service.impact}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* ── Swipe hint + morphing dots ── */}
                <div className="flex justify-center items-center gap-2 pt-3 pb-1">
                    <span className="text-[11px] tracking-[0.15em] uppercase text-white/20">
                        {t("swipeHint")}
                    </span>
                </div>
                <div className="flex justify-center items-center gap-[6px] pb-8 pt-2">
                    {services.map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            aria-label={t("serviceAriaLabel", { number: i + 1 })}
                            className="rounded-full p-0 border-0 bg-transparent"
                            style={{
                                width:
                                    activeMobileSlide === i ? 22 : 6,
                                height: 6,
                                backgroundColor:
                                    activeMobileSlide === i
                                        ? "#ff5500"
                                        : "rgba(255,255,255,0.10)",
                                transition:
                                    "all 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                            }}
                            onClick={() => setActiveMobileSlide(i)}
                        />
                    ))}
                </div>
            </div>

            {/* ══════════════ Desktop: sticky split-screen (unchanged) ══════════════ */}
            <div className="hidden md:flex min-h-screen">
                {/* Sticky Left Panel */}
                <div className="w-1/2 h-screen sticky top-0 flex items-start bg-black border-r border-white/[0.06] z-10 overflow-hidden relative">
                    <div className="absolute inset-0 pointer-events-none">
                        <div
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[120px] opacity-15 will-change-transform"
                            style={GLOW_STYLE}
                        />
                    </div>

                    <div className="relative z-10 w-full h-full flex flex-col justify-center pl-16 lg:pl-20 pr-12 lg:pr-16">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-5 h-[1px] bg-[#ff5500]" />
                            <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                                {t("eyebrow")} &bull; {activeNum}
                            </span>
                        </div>

                        <h2
                            key={activeService}
                            className="font-title font-medium text-[clamp(2.5rem,4vw,4.5rem)] leading-[0.92] tracking-[-0.04em] text-white service-animate-up"
                        >
                            {activeTitle}
                        </h2>

                        <div className="h-px bg-white/[0.06] my-8 max-w-[200px]" />

                        <div
                            key={`icon-${activeService}`}
                            className="service-animate-scale origin-left"
                        >
                            <div className="w-32 h-32 p-7 rounded-[1.5rem] bg-white/[0.03] border border-white/[0.06] skew-y-3 hover:skew-y-0 transition-transform duration-700 ease-out">
                                <ActiveIcon className="w-full h-full text-[#ff5500]" />
                            </div>
                        </div>
                    </div>

                    <div
                        className="absolute inset-0 opacity-[0.04] pointer-events-none"
                        style={NOISE_STYLE}
                    />
                </div>

                {/* Scrollable Right Panel */}
                <div className="w-1/2 bg-black">
                    {services.map((service, i) => (
                        <DesktopServiceItem
                            key={i}
                            service={service}
                            index={i}
                            activeService={activeService}
                            labels={labels}
                        />
                    ))}
                    <div className="h-[20vh]" />
                </div>
            </div>
        </section>
    )
}

/* ───────────────────────── Desktop Item ───────────────────────── */

const DesktopServiceItem = memo(function DesktopServiceItem({
    service,
    index,
    activeService,
    labels,
}: {
    service: ServiceItem
    index: number
    activeService: number
    labels: Labels
}) {
    const isActive = activeService === index

    return (
        <div className="service-item-desktop min-h-screen flex flex-col justify-center pl-12 lg:pl-16 pr-12 lg:pr-16 py-20 border-b border-white/[0.06] group transition-colors duration-700 hover:bg-white/[0.015]">
            <span
                className={`font-title text-[13px] tracking-[0.2em] mb-4 transition-colors duration-500 ${
                    isActive ? "text-[#ff5500]" : "text-white/15"
                }`}
            >
                {String(index + 1).padStart(2, "0")}
            </span>

            <h3
                className={`font-title font-medium text-[clamp(2rem,3.5vw,3.5rem)] leading-[0.95] tracking-[-0.03em] mb-6 transition-all duration-500 ${
                    isActive
                        ? "text-white translate-x-0"
                        : "text-white/25 -translate-x-3"
                }`}
            >
                {service.title}
            </h3>

            <p
                className={`text-[17px] lg:text-[18px] leading-[1.7] max-w-xl mb-8 transition-all duration-500 ${
                    isActive
                        ? "text-white/55 opacity-100"
                        : "text-white/15 opacity-60"
                }`}
            >
                {service.description}
            </p>

            <div
                className={`h-px mb-5 transition-colors duration-500 ${
                    isActive ? "bg-white/[0.08]" : "bg-white/[0.04]"
                }`}
            />

            <div className="flex flex-col gap-0">
                <DetailRow
                    label={labels.solves}
                    value={service.solves}
                    isActive={isActive}
                    delay={0}
                />
                <div
                    className={`h-px transition-colors duration-500 ${
                        isActive ? "bg-white/[0.05]" : "bg-white/[0.03]"
                    }`}
                />
                <DetailRow
                    label={labels.forWhom}
                    value={service.forWhom}
                    isActive={isActive}
                    delay={1}
                />
                <div
                    className={`h-px transition-colors duration-500 ${
                        isActive ? "bg-white/[0.05]" : "bg-white/[0.03]"
                    }`}
                />
                <DetailRow
                    label={labels.impact}
                    value={service.impact}
                    isActive={isActive}
                    delay={2}
                />
            </div>
        </div>
    )
})

/* ───────────────────────── Detail Row ───────────────────────── */

const DetailRow = memo(function DetailRow({
    label,
    value,
    isActive,
    delay,
}: {
    label: string
    value: string
    isActive: boolean
    delay: number
}) {
    const delayMs = `${delay * 60}ms`

    return (
        <div className="flex items-start gap-4 py-4">
            <ArrowRight
                className={`w-5 h-5 mt-0.5 text-[#ff5500] flex-shrink-0 transition-all duration-500 ${
                    isActive
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-3 opacity-0"
                }`}
                style={{ transitionDelay: delayMs }}
            />
            <div>
                <span
                    className={`text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-500 ${
                        isActive ? "text-[#ff5500]/70" : "text-white/15"
                    }`}
                >
                    {label}
                </span>
                <p
                    className={`text-[15px] lg:text-[16px] leading-relaxed mt-1 transition-all duration-500 ${
                        isActive
                            ? "text-white/50 translate-x-0"
                            : "text-white/15 translate-x-2"
                    }`}
                    style={{ transitionDelay: delayMs }}
                >
                    {value}
                </p>
            </div>
        </div>
    )
})
