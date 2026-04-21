"use client"

import { memo } from "react"
import type { CSSProperties } from "react"
import { useTranslations } from "next-intl"
import { Code2, LayoutDashboard, Smartphone, Workflow, Palette } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import ScrollStack, { ScrollStackItem } from "@/components/ui/scroll-stack"

interface ServiceItem {
    title: string
    description: string
}

const SERVICE_ICONS: readonly LucideIcon[] = [
    Code2,
    LayoutDashboard,
    Smartphone,
    Workflow,
    Palette,
] as const

// Module-level styles — stable references, no re-creation per render.
const CARD_ITEM_CLASS =
    "!h-[320px] md:!h-[360px] !p-6 md:!p-12 bg-[#0a0a0a] border border-white/[0.08] overflow-hidden"

const GLOW_TOP_RIGHT: CSSProperties = {
    background:
        "radial-gradient(ellipse 70% 55% at 100% 0%, rgba(255,85,0,0.14) 0%, rgba(255,85,0,0.04) 40%, transparent 70%)",
}
const GLOW_BOTTOM_LEFT: CSSProperties = {
    background:
        "radial-gradient(ellipse 45% 40% at 0% 100%, rgba(255,122,51,0.06) 0%, transparent 60%)",
}
const DIVIDER_STYLE: CSSProperties = {
    background:
        "linear-gradient(to right, rgba(255,85,0,0.35), rgba(255,255,255,0.10) 40%, transparent)",
}

// Scroll stack tuning — module-level to avoid prop identity churn.
const STACK_CONFIG = {
    stackPosition: "14%",
    scaleEndPosition: "6%",
    itemDistance: 100,
    itemScale: 0.03,
    itemStackDistance: 28,
    baseScale: 0.88,
    blurAmount: 1,
} as const

interface ServiceCardProps {
    index: number
    title: string
    description: string
    Icon: LucideIcon
}

const ServiceCard = memo(function ServiceCard({
    index,
    title,
    description,
    Icon,
}: ServiceCardProps) {
    const num = String(index + 1).padStart(2, "0")

    return (
        <ScrollStackItem itemClassName={CARD_ITEM_CLASS}>
            {/* Orange diffuse glows — subtle brand wash matching the site's radial-gradient house pattern. */}
            <div className="absolute inset-0 pointer-events-none" style={GLOW_TOP_RIGHT} />
            <div className="absolute inset-0 pointer-events-none" style={GLOW_BOTTOM_LEFT} />

            <div className="relative h-full flex flex-col md:flex-row gap-6 md:gap-12">
                <div className="flex-1 flex flex-col min-w-0">
                    <div className="flex items-center gap-3 md:gap-4 mb-5 md:mb-8">
                        <span className="font-serif italic font-normal text-4xl md:text-6xl tabular-nums leading-none bg-gradient-to-br from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            {num}
                        </span>
                        <div className="h-px flex-1" style={DIVIDER_STYLE} />
                    </div>

                    <h3 className="font-title font-medium text-[clamp(1.5rem,3vw,2.75rem)] leading-[1.05] tracking-[-0.03em] text-white mb-3 md:mb-5">
                        {title}
                    </h3>

                    <p className="text-white/55 text-sm md:text-lg leading-relaxed max-w-[520px]">
                        {description}
                    </p>
                </div>

                {/* Icon hidden on mobile (space-constrained), shown from md+ */}
                <div className="hidden md:flex items-center justify-center w-[200px] shrink-0">
                    <Icon className="w-24 h-24 text-[#ff5500]/25" strokeWidth={1} />
                </div>
            </div>
        </ScrollStackItem>
    )
})

export function WhatWeDo() {
    const t = useTranslations("home.whatWeDo")
    const services = t.raw("services") as ServiceItem[]

    return (
        <section id="what-we-do-section" className="relative">
            {/* Intro */}
            <div className="max-w-[1600px] mx-auto px-6 md:px-8 lg:px-20 pt-20 md:pt-40 pb-8 md:pb-12">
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

            {/* Scroll stack — uses the page scroll (no internal scroll container) */}
            <div className="max-w-[1600px] mx-auto px-6 md:px-8 lg:px-20">
                <ScrollStack useWindowScroll {...STACK_CONFIG}>
                    {services.map((service, i) => (
                        <ServiceCard
                            key={i}
                            index={i}
                            title={service.title}
                            description={service.description}
                            Icon={SERVICE_ICONS[i] ?? Code2}
                        />
                    ))}
                </ScrollStack>
            </div>
        </section>
    )
}
