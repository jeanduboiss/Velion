"use client"

import { useCallback, useState } from "react"
import type { CSSProperties } from "react"
import { useTranslations } from "next-intl"
import { Code2, LayoutDashboard, Smartphone, Workflow, Palette } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import ScrollStack, { ScrollStackItem } from "@/components/ui/scroll-stack"
import { ServiceBento, type ServiceFeature } from "@/components/sections/service-bento"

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

// Pin geometry must satisfy:
//   stackPosition·H + itemStackDistance·(N-1) + cardH ≤ H − bottomSafety
// Also leave room for the sticky navbar (~72px) above the first stacked card.
// With N=5 and a 704px viewport the budget works out to:
//   top: 10%·704 + 16·4 = 134   (navbar 72 → ~60px clearance)
//   cardH budget: 704 − 134 − 40 = 530
// Scroll budget tuned: itemDistance 40 (was 80) and endClearance 40 (was 180)
// cut ~300px of "dead" scroll where nothing visually changes, keeping the
// pre-stack rhythm intact. releaseClearance still guarantees the last card
// exits cleanly because it's max()'d against cardH+stackPos+step·(N-1).
const STACK_CONFIG = {
    stackPosition: "14%",
    scaleEndPosition: "6%",
    itemDistance: 40,
    itemScale: 0.02,
    itemStackDistance: 16,
    baseScale: 0.9,
    blurAmount: 0,
    endClearance: 40,
    useWindowScroll: true,
} as const

// Card height tracks viewport so last pinned card fits between navbar and
// viewport bottom on short laptops (≥700px). Hard caps preserve the design
// on larger screens. Budget: top = 14%·H + 64, bottomClearance ≥ 46.
const SHELL_CLASS =
    "!h-[clamp(400px,calc(100vh-210px),560px)] " +
    "xl:!h-[clamp(440px,calc(100vh-240px),600px)] " +
    "bg-[#0a0a0a] border border-white/[0.08] " +
    "overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]"

const SHELL_GLOW_STYLE: CSSProperties = {
    background:
        "radial-gradient(ellipse 70% 50% at 100% 0%, rgba(255,85,0,0.10) 0%, rgba(255,85,0,0.03) 40%, transparent 70%), " +
        "radial-gradient(ellipse 50% 40% at 0% 100%, rgba(255,122,51,0.06) 0%, transparent 60%)",
}

export function WhatWeDo() {
    const t = useTranslations("home.whatWeDo")
    const services = t.raw("services") as ServiceItem[]

    const [topCardIndex, setTopCardIndex] = useState(0)

    const handleActiveCardChange = useCallback((idx: number) => {
        setTopCardIndex(idx)
    }, [])

    return (
        <section id="what-we-do-section" className="relative pb-16 md:pb-24 lg:pb-32">
            <div className="max-w-[1600px] mx-auto px-6 md:px-8 lg:px-20 pt-20 md:pt-32 pb-8 md:pb-12">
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

            {/* Mobile: stack vertical */}
            <div className="max-w-[1600px] mx-auto px-6 md:px-8 lg:hidden">
                <div className="flex flex-col gap-12">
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
            </div>

            {/* Desktop: ScrollStack parallax-sticky */}
            <div className="hidden lg:block max-w-[1600px] mx-auto px-6 md:px-8 lg:px-20">
                <ScrollStack {...STACK_CONFIG} onActiveCardChange={handleActiveCardChange}>
                    {services.map((service, i) => (
                        <ScrollStackItem key={i} itemClassName={SHELL_CLASS}>
                            <div
                                className="absolute inset-0 pointer-events-none rounded-[40px]"
                                style={SHELL_GLOW_STYLE}
                            />
                            <div className="relative h-full p-4 md:p-6 lg:p-8">
                                <ServiceBento
                                    index={i}
                                    title={service.title}
                                    description={service.description}
                                    Icon={SERVICE_ICONS[i] ?? Code2}
                                    features={service.features}
                                    isActive={i === topCardIndex}
                                />
                            </div>
                        </ScrollStackItem>
                    ))}
                </ScrollStack>
            </div>
        </section>
    )
}
