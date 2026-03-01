"use client"

import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import {
    Code2,
    Cloud,
    Smartphone,
    MessageSquare,
    Workflow,
    PenTool,
    Megaphone,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

const EASE = [0.16, 1, 0.3, 1] as const

interface ServiceMeta {
    icon: LucideIcon
    span: string
}

const SERVICE_META: ServiceMeta[] = [
    { icon: Code2, span: "lg:col-span-2" },
    { icon: Cloud, span: "" },
    { icon: Smartphone, span: "" },
    { icon: MessageSquare, span: "" },
    { icon: Workflow, span: "" },
    { icon: PenTool, span: "" },
    { icon: Megaphone, span: "lg:col-span-2" },
]

interface ServiceItem {
    title: string
    description: string
    solves: string
    forWhom: string
    impact: string
}

export function WhatWeDo() {
    const t = useTranslations("home.whatWeDo")
    const services = t.raw("services") as ServiceItem[]
    const labels = {
        solves: t("labels.solves"),
        forWhom: t("labels.forWhom"),
        impact: t("labels.impact"),
    }

    return (
        <section className="relative bg-[#0a0a0a] py-24 lg:py-32 overflow-hidden">
            {/* Ambient glow */}
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[30%] pointer-events-none"
                style={{ background: "radial-gradient(ellipse, rgba(255,85,0,0.04) 0%, transparent 70%)" }}
            />

            <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="mb-14 lg:mb-20"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16">
                        <h2 className="font-title font-black text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[0.95] tracking-[-0.04em] text-white">
                            {t("headline")}
                            <br />
                            <span className="font-serif italic font-normal text-[#ff5500]">
                                {t("headlineAccent")}
                            </span>
                        </h2>
                        <p className="text-[15px] text-white/40 leading-relaxed max-w-lg self-end">
                            {t("subtitle")}
                        </p>
                    </div>
                </motion.div>

                {/* Bento grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {services.map((service, i) => {
                        const meta = SERVICE_META[i]
                        const num = String(i + 1).padStart(2, "0")

                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
                                className={`group relative ${meta.span}`}
                            >
                                <ServiceCard
                                    service={service}
                                    icon={meta.icon}
                                    num={num}
                                    labels={labels}
                                    isWide={meta.span.includes("col-span-2")}
                                />
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

/* ───────────────────────── ServiceCard ───────────────────────── */

interface ServiceCardProps {
    service: ServiceItem
    icon: LucideIcon
    num: string
    labels: { solves: string; forWhom: string; impact: string }
    isWide: boolean
}

function ServiceCard({ service, icon: Icon, num, labels, isWide }: ServiceCardProps) {
    return (
        <div
            className={`
                relative rounded-2xl border border-white/[0.06] bg-[#111111]
                p-7 lg:p-8 overflow-hidden
                transition-all duration-500 ease-out
                hover:border-[#ff5500]/20 hover:bg-[#131313]
                ${isWide ? "min-h-[240px]" : "min-h-[260px]"}
            `}
        >
            {/* Number watermark */}
            <span className="absolute top-5 right-6 font-title text-[11px] tracking-[0.15em] text-white/[0.08] select-none">
                {num}
            </span>

            {/* Orange top accent on hover */}
            <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#ff5500]/0 to-transparent group-hover:via-[#ff5500]/40 transition-all duration-500" />

            {/* Icon */}
            <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center mb-5 group-hover:border-[#ff5500]/20 group-hover:bg-[#ff5500]/[0.06] transition-all duration-500">
                <Icon className="w-[18px] h-[18px] text-white/40 group-hover:text-[#ff5500] transition-colors duration-500" />
            </div>

            {/* Title */}
            <h3 className="font-title font-black text-[1.1rem] lg:text-[1.2rem] leading-tight tracking-[-0.02em] text-white mb-3">
                {service.title}
            </h3>

            {/* Default: description */}
            <p className="text-[13.5px] text-white/35 leading-relaxed transition-opacity duration-300 group-hover:opacity-0">
                {service.description}
            </p>

            {/* Hover: detail items */}
            <div className="absolute left-7 right-7 lg:left-8 lg:right-8 bottom-7 lg:bottom-8 flex flex-col gap-2.5 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                <DetailLine label={labels.solves} value={service.solves} delay="0ms" />
                <DetailLine label={labels.forWhom} value={service.forWhom} delay="50ms" />
                <DetailLine label={labels.impact} value={service.impact} delay="100ms" />
            </div>
        </div>
    )
}

/* ───────────────────────── DetailLine ───────────────────────── */

function DetailLine({ label, value, delay }: { label: string; value: string; delay: string }) {
    return (
        <div
            className="opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
            style={{ transitionDelay: delay }}
        >
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#ff5500]/70">
                {label}
            </span>
            <p className="text-[12.5px] text-white/50 leading-snug mt-0.5">
                {value}
            </p>
        </div>
    )
}
