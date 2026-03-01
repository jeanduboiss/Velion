"use client"

import React, { useLayoutEffect, useRef, useState, useMemo, memo } from "react"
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

const MOBILE_EASE = [0.25, 0.1, 0.25, 1] as const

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
            {/* ── Mobile ── */}
            <div className="md:hidden py-20 px-6">
                <div className="mb-12">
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
                    <p className="mt-5 text-[14px] text-white/40 leading-relaxed max-w-sm">
                        {t("subtitle")}
                    </p>
                </div>

                <div className="flex flex-col gap-6">
                    {services.map((service, i) => (
                        <MobileServiceCard
                            key={i}
                            service={service}
                            index={i}
                            labels={labels}
                        />
                    ))}
                </div>
            </div>

            {/* ── Desktop: sticky split-screen ── */}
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

/* ───────────────────────── Mobile Card ───────────────────────── */

const MobileServiceCard = memo(function MobileServiceCard({
    service,
    index,
    labels,
}: {
    service: ServiceItem
    index: number
    labels: Labels
}) {
    const meta = SERVICES_META[index]
    const Icon = meta.icon
    const num = String(index + 1).padStart(2, "0")

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: MOBILE_EASE,
            }}
            className="will-change-transform"
        >
            <div className="relative overflow-hidden p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
                <div className="flex justify-between items-start mb-5 relative z-10">
                    <div
                        className={`p-3 rounded-xl bg-gradient-to-br ${meta.color} bg-opacity-20 border border-white/[0.08]`}
                    >
                        <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="font-title text-4xl text-white/[0.04] select-none tracking-tighter">
                        {num}
                    </span>
                </div>

                <div className="relative z-10">
                    <h3 className="font-title font-black text-[1.2rem] leading-tight tracking-[-0.02em] text-white mb-2">
                        {service.title}
                    </h3>
                    <p className="text-[13.5px] text-white/35 leading-relaxed mb-5">
                        {service.description}
                    </p>

                    <div className="flex flex-col gap-2">
                        <MobileDetail label={labels.solves} value={service.solves} />
                        <MobileDetail label={labels.forWhom} value={service.forWhom} />
                        <MobileDetail label={labels.impact} value={service.impact} />
                    </div>
                </div>
            </div>
        </motion.div>
    )
})

/* ───────────────────────── Mobile Detail ───────────────────────── */

const MobileDetail = memo(function MobileDetail({
    label,
    value,
}: {
    label: string
    value: string
}) {
    return (
        <div>
            <span className="text-[9px] font-medium tracking-[0.2em] uppercase text-[#ff5500]/60">
                {label}
            </span>
            <p className="text-[12px] text-white/40 leading-snug">{value}</p>
        </div>
    )
})
