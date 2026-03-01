"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { Layers, Smartphone, MessageSquare } from "lucide-react"

const STATUS_STYLES: Record<string, string> = {
    "En desarrollo": "bg-[#ff5500]/10 text-[#ff5500] border border-[#ff5500]/30",
    "In progress":   "bg-[#ff5500]/10 text-[#ff5500] border border-[#ff5500]/30",
    "Próximamente":  "bg-white/[0.06] text-white/50 border border-white/[0.12]",
    "Coming soon":   "bg-white/[0.06] text-white/50 border border-white/[0.12]",
    "Activo":        "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25",
    "Active":        "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25",
}

export function OurEdge() {
    const t = useTranslations("home.ourEdge")

    const items = [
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
    ]

    return (
        <section className="relative w-full bg-[#0d0d0d] py-24 lg:py-32">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

                {/* Header — sin animación de opacity para garantizar visibilidad */}
                <div className="mb-16 lg:mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-5 h-[1px] bg-[#ff5500]" />
                            <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-[#ff5500]">
                                {t("eyebrow")}
                            </span>
                        </div>
                    </motion.div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0 }}
                            transition={{ duration: 0.7, delay: 0.05 }}
                            className="font-title font-black leading-[0.9] tracking-[-0.04em] text-white"
                            style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
                        >
                            {t("title")}
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0 }}
                            transition={{ duration: 0.7, delay: 0.15 }}
                            className="text-white/40 text-base md:text-[17px] leading-relaxed lg:self-end"
                        >
                            {t("description")}
                        </motion.p>
                    </div>
                </div>

                {/* 3 tarjetas */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {items.map((item, i) => {
                        const Icon = item.icon
                        const statusClass =
                            STATUS_STYLES[item.status] ??
                            "bg-white/[0.06] text-white/50 border border-white/[0.12]"

                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="bg-[#161616] border border-white/[0.09] rounded-2xl p-8 flex flex-col gap-6"
                            >
                                <div className="w-10 h-10 rounded-xl bg-[#ff5500]/10 border border-[#ff5500]/25 flex items-center justify-center">
                                    <Icon size={18} className="text-[#ff5500]" />
                                </div>
                                <div className="flex flex-col gap-2 flex-1">
                                    <h3 className="font-title font-bold text-white text-xl tracking-tight">
                                        {item.title}
                                    </h3>
                                    <p className="text-white/40 text-sm leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                                <span
                                    className={`self-start text-[11px] font-bold tracking-[0.15em] uppercase px-3 py-1.5 rounded-full ${statusClass}`}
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
