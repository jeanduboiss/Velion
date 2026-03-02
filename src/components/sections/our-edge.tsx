"use client"

import { useMemo } from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { Layers, Smartphone, MessageSquare } from "lucide-react"

/* ───────────────── Constants ───────────────── */

const STATUS_STYLES: Record<string, string> = {
    "En desarrollo": "bg-[#ff5500]/10 text-[#ff5500] border border-[#ff5500]/30",
    "In progress":   "bg-[#ff5500]/10 text-[#ff5500] border border-[#ff5500]/30",
    "Próximamente":  "bg-white/[0.06] text-white/50 border border-white/[0.12]",
    "Coming soon":   "bg-white/[0.06] text-white/50 border border-white/[0.12]",
    "Activo":        "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25",
    "Active":        "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25",
}

const EYEBROW_INITIAL = { opacity: 0, y: 16 }
const EYEBROW_ANIMATE = { opacity: 1, y: 0 }
const VIEWPORT_ONCE = { once: true, amount: 0 } as const
const EYEBROW_TRANSITION = { duration: 0.6 }

const HEADING_INITIAL = { opacity: 0, y: 20 }
const HEADING_ANIMATE = { opacity: 1, y: 0 }
const HEADING_TRANSITION = { duration: 0.7, delay: 0.05 }

const DESCRIPTION_INITIAL = { opacity: 0, y: 20 }
const DESCRIPTION_ANIMATE = { opacity: 1, y: 0 }
const DESCRIPTION_TRANSITION = { duration: 0.7, delay: 0.15 }

const CARD_INITIAL = { opacity: 0, y: 20 }
const CARD_ANIMATE = { opacity: 1, y: 0 }

const HEADING_STYLE = { fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)" }

const DEFAULT_STATUS_CLASS = "bg-white/[0.06] text-white/50 border border-white/[0.12]"

export function OurEdge() {
    const t = useTranslations("home.ourEdge")

    const items = useMemo(() => [
        {
            icon: Layers,
            title: t("items.saas.title"),
            description: t("items.saas.description"),
            status: t("items.saas.status"),
        },
        {
            icon: Smartphone,
            title: t("items.mobile.title"),
            description: t("items.mobile.description"),
            status: t("items.mobile.status"),
        },
        {
            icon: MessageSquare,
            title: t("items.discord.title"),
            description: t("items.discord.description"),
            status: t("items.discord.status"),
        },
    ], [t])

    return (
        <section className="relative w-full bg-[#0d0d0d] py-12 lg:py-14">
            <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-16">

                {/* Header */}
                <div className="mb-8 lg:mb-10">
                    <motion.div
                        initial={EYEBROW_INITIAL}
                        whileInView={EYEBROW_ANIMATE}
                        viewport={VIEWPORT_ONCE}
                        transition={EYEBROW_TRANSITION}
                    >
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="w-4 h-[1px] bg-[#ff5500]" />
                            <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                                {t("eyebrow")}
                            </span>
                        </div>
                    </motion.div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-14">
                        <motion.h2
                            initial={HEADING_INITIAL}
                            whileInView={HEADING_ANIMATE}
                            viewport={VIEWPORT_ONCE}
                            transition={HEADING_TRANSITION}
                            className="font-title font-medium leading-[0.9] tracking-[-0.04em] text-white"
                            style={HEADING_STYLE}
                        >
                            {t("title")}
                        </motion.h2>
                        <motion.p
                            initial={DESCRIPTION_INITIAL}
                            whileInView={DESCRIPTION_ANIMATE}
                            viewport={VIEWPORT_ONCE}
                            transition={DESCRIPTION_TRANSITION}
                            className="text-white/40 text-xs md:text-[13px] leading-relaxed lg:self-end"
                        >
                            {t("description")}
                        </motion.p>
                    </div>
                </div>

                {/* 3 tarjetas */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {items.map((item, i) => {
                        const Icon = item.icon
                        const statusClass =
                            STATUS_STYLES[item.status] ?? DEFAULT_STATUS_CLASS

                        return (
                            <motion.div
                                key={i}
                                initial={CARD_INITIAL}
                                whileInView={CARD_ANIMATE}
                                viewport={VIEWPORT_ONCE}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="bg-[#161616] border border-white/[0.09] rounded-xl p-5 flex flex-col gap-3"
                            >
                                <div className="w-8 h-8 rounded-lg bg-[#ff5500]/10 border border-[#ff5500]/25 flex items-center justify-center">
                                    <Icon size={14} className="text-[#ff5500]" />
                                </div>
                                <div className="flex flex-col gap-1.5 flex-1">
                                    <h3 className="font-title font-medium text-white text-base tracking-tight">
                                        {item.title}
                                    </h3>
                                    <p className="text-white/40 text-xs leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                                <span
                                    className={`self-start text-[10px] font-medium tracking-[0.15em] uppercase px-2.5 py-1 rounded-full ${statusClass}`}
                                >
                                    {item.status}
                                </span>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
