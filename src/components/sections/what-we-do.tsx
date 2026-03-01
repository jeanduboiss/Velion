"use client"

import React, { useLayoutEffect, useEffect, useRef, useState, useMemo, useCallback, memo } from "react"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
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

/* ───────────────── Constants (module-level, zero re-alloc) ───────────────── */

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
    const [activeService, setActiveService] = useState(0)

    /* ── Mobile carousel tracking ── */
    const mobileScrollRef = useRef<HTMLDivElement>(null)
    const [activeMobileSlide, setActiveMobileSlide] = useState(0)

    const trackActiveSlide = useCallback(() => {
        const el = mobileScrollRef.current
        if (!el) return
        const cards = el.querySelectorAll<HTMLElement>("[data-service-card]")
        if (!cards.length) return

        const containerRect = el.getBoundingClientRect()
        const center = containerRect.left + containerRect.width / 2
        let closest = 0
        let minDist = Infinity

        cards.forEach((card, i) => {
            const r = card.getBoundingClientRect()
            const d = Math.abs(r.left + r.width / 2 - center)
            if (d < minDist) {
                minDist = d
                closest = i
            }
        })
        setActiveMobileSlide(closest)
    }, [])

    useEffect(() => {
        const el = mobileScrollRef.current
        if (!el) return
        el.addEventListener("scroll", trackActiveSlide, { passive: true })
        return () => el.removeEventListener("scroll", trackActiveSlide)
    }, [trackActiveSlide])

    /* ── Desktop scroll-trigger ── */
    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger)

        setActiveService(0)

        const ctx = gsap.context(() => {
            ScrollTrigger.matchMedia({
                "(min-width: 768px)": function () {
                    const sections = gsap.utils.toArray<HTMLElement>(
                        ".service-item-desktop",
                    )
                    sections.forEach((section, i) => {
                        ScrollTrigger.create({
                            trigger: section,
                            start: "top 50%",
                            end: "bottom 50%",
                            onToggle: (self) => {
                                if (self.isActive) setActiveService(i)
                            },
                        })
                    })
                    setTimeout(() => ScrollTrigger.refresh(), 100)
                },
            })
        }, containerRef)

        return () => ctx.revert()
    }, [locale])

    const ActiveIcon = SERVICES_META[activeService]?.icon ?? Code2
    const activeTitle = services[activeService]?.title ?? ""
    const activeNum = String(activeService + 1).padStart(2, "0")

    return (
        <section ref={containerRef} className="relative bg-black">
            {/* ══════════════ Mobile: horizontal swipe carousel ══════════════ */}
            <div className="md:hidden py-20">
                {/* Header */}
                <div className="px-6 mb-12">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                    </div>
                    <h2 className="font-title font-black text-[clamp(2rem,6vw,3rem)] leading-[0.95] tracking-[-0.04em] text-white">
                        {t("headline")}
                        <br />
                        <span className="font-serif italic font-normal text-[#ff5500]">
                            {t("headlineAccent")}
                        </span>
                    </h2>
                    <p className="mt-5 text-[14px] text-white/40 leading-relaxed">
                        {t("subtitle")}
                    </p>
                </div>

                {/* Carousel track */}
                <div
                    ref={mobileScrollRef}
                    className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none pl-6"
                    style={{ paddingRight: "18vw" }}
                >
                    {services.map((service, i) => (
                        <MobileServiceSlide
                            key={i}
                            service={service}
                            index={i}
                            isActive={activeMobileSlide === i}
                            total={services.length}
                        />
                    ))}
                </div>

                {/* Progress dots */}
                <div className="flex justify-center items-center gap-[6px] mt-8">
                    {services.map((_, i) => (
                        <div
                            key={i}
                            className="rounded-full"
                            style={{
                                width: activeMobileSlide === i ? 22 : 6,
                                height: 6,
                                backgroundColor:
                                    activeMobileSlide === i
                                        ? "#ff5500"
                                        : "rgba(255,255,255,0.10)",
                                transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* ══════════════ Desktop: sticky split-screen ══════════════ */}
            <div className="hidden md:flex min-h-screen">
                {/* Sticky Left Panel */}
                <div className="w-1/2 h-screen sticky top-0 flex items-start bg-black border-r border-white/[0.06] z-10 overflow-hidden relative">
                    {/* Gradient glow */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[120px] opacity-15 will-change-transform"
                            style={GLOW_STYLE}
                        />
                    </div>

                    {/* Content — left-aligned, vertically centered */}
                    <div className="relative z-10 w-full h-full flex flex-col justify-center pl-16 lg:pl-20 pr-12 lg:pr-16">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-5 h-[1px] bg-[#ff5500]" />
                            <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                                {t("eyebrow")} &bull; {activeNum}
                            </span>
                        </div>

                        <h2
                            key={activeService}
                            className="font-title font-black text-[clamp(2.5rem,4vw,4.5rem)] leading-[0.92] tracking-[-0.04em] text-white service-animate-up"
                        >
                            {activeTitle}
                        </h2>

                        <div className="h-px bg-white/[0.06] my-8 max-w-[200px]" />

                        {/* Skewed icon */}
                        <div
                            key={`icon-${activeService}`}
                            className="service-animate-scale origin-left"
                        >
                            <div className="w-32 h-32 p-7 rounded-[1.5rem] bg-white/[0.03] border border-white/[0.06] skew-y-3 hover:skew-y-0 transition-transform duration-700 ease-out">
                                <ActiveIcon className="w-full h-full text-[#ff5500]" />
                            </div>
                        </div>
                    </div>

                    {/* Noise texture */}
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

/* ───────────────────────── Mobile Service Slide ───────────────────────── */

const MobileServiceSlide = memo(function MobileServiceSlide({
    service,
    index,
    isActive,
    total,
}: {
    service: ServiceItem
    index: number
    isActive: boolean
    total: number
}) {
    const meta = SERVICES_META[index]
    const Icon = meta?.icon ?? Code2
    const num = String(index + 1).padStart(2, "0")

    return (
        <div
            data-service-card
            className="snap-center flex-shrink-0 w-[80vw] relative overflow-hidden rounded-3xl flex flex-col"
            style={{
                height: 430,
                background: isActive
                    ? "linear-gradient(168deg, rgba(255,85,0,0.05) 0%, rgba(255,255,255,0.02) 40%, rgba(255,255,255,0.008) 100%)"
                    : "linear-gradient(168deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.008) 100%)",
                border: isActive
                    ? "1px solid rgba(255,85,0,0.15)"
                    : "1px solid rgba(255,255,255,0.05)",
                opacity: isActive ? 1 : 0.4,
                transform: isActive ? "scale(1)" : "scale(0.95)",
                transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
        >
            {/* Noise texture */}
            <div
                className="absolute inset-0 opacity-[0.025] pointer-events-none"
                style={NOISE_STYLE}
            />

            {/* Top glow line — active only */}
            <div
                className="absolute top-0 left-0 right-0 h-[1px]"
                style={{
                    background: isActive
                        ? "linear-gradient(90deg, transparent 5%, rgba(255,85,0,0.6) 35%, rgba(255,138,51,0.4) 65%, transparent 95%)"
                        : "transparent",
                    transition: "background 0.5s ease",
                }}
            />

            {/* Ghost number watermark */}
            <span
                className="absolute -bottom-6 -right-2 font-title font-black select-none pointer-events-none leading-none"
                style={{
                    fontSize: "11rem",
                    color: isActive ? "rgba(255,85,0,0.035)" : "rgba(255,255,255,0.015)",
                    transition: "color 0.5s ease",
                }}
            >
                {num}
            </span>

            {/* Content */}
            <div className="relative z-10 p-7 flex flex-col h-full">
                {/* Top row: icon + counter */}
                <div className="flex items-center justify-between">
                    <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center"
                        style={{
                            background: isActive
                                ? "rgba(255,85,0,0.10)"
                                : "rgba(255,255,255,0.03)",
                            border: isActive
                                ? "1px solid rgba(255,85,0,0.20)"
                                : "1px solid rgba(255,255,255,0.06)",
                            boxShadow: isActive
                                ? "0 0 24px rgba(255,85,0,0.08)"
                                : "none",
                            transition: "all 0.5s ease",
                        }}
                    >
                        <Icon
                            className="w-5 h-5"
                            style={{
                                color: isActive ? "#ff5500" : "rgba(255,255,255,0.25)",
                                transition: "color 0.5s ease",
                            }}
                        />
                    </div>
                    <span
                        className="text-[12px] font-mono tracking-[0.15em]"
                        style={{
                            color: isActive
                                ? "rgba(255,85,0,0.45)"
                                : "rgba(255,255,255,0.12)",
                            transition: "color 0.5s ease",
                        }}
                    >
                        {num}/{String(total).padStart(2, "0")}
                    </span>
                </div>

                {/* Bottom: title + description */}
                <div className="mt-auto">
                    <h3 className="font-title font-black text-[1.65rem] leading-[1.05] tracking-[-0.03em] text-white mb-4">
                        {service.title}
                    </h3>

                    {/* Accent line */}
                    <div
                        className="h-[2px] mb-4"
                        style={{
                            width: isActive ? 32 : 20,
                            background: isActive
                                ? "rgba(255,85,0,0.50)"
                                : "rgba(255,255,255,0.08)",
                            transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                    />

                    <p className="text-[13.5px] text-white/38 leading-[1.72]">
                        {service.description}
                    </p>
                </div>
            </div>
        </div>
    )
})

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
            {/* Number */}
            <span
                className={`font-title text-[13px] tracking-[0.2em] mb-4 transition-colors duration-500 ${
                    isActive ? "text-[#ff5500]" : "text-white/15"
                }`}
            >
                {String(index + 1).padStart(2, "0")}
            </span>

            {/* Title */}
            <h3
                className={`font-title font-black text-[clamp(2rem,3.5vw,3.5rem)] leading-[0.95] tracking-[-0.03em] mb-6 transition-all duration-500 ${
                    isActive
                        ? "text-white translate-x-0"
                        : "text-white/25 -translate-x-3"
                }`}
            >
                {service.title}
            </h3>

            {/* Description */}
            <p
                className={`text-[17px] lg:text-[18px] leading-[1.7] max-w-xl mb-8 transition-all duration-500 ${
                    isActive
                        ? "text-white/55 opacity-100"
                        : "text-white/15 opacity-60"
                }`}
            >
                {service.description}
            </p>

            {/* Separator */}
            <div
                className={`h-px mb-5 transition-colors duration-500 ${
                    isActive ? "bg-white/[0.08]" : "bg-white/[0.04]"
                }`}
            />

            {/* Details */}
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
