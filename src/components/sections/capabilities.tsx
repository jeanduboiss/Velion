"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { Code2, Smartphone, Layers, Workflow, Globe, MessageSquare } from "lucide-react"

export function Capabilities() {
    const t = useTranslations("home.capabilities")

    const services = [
        {
            icon: Code2,
            title: t("services.software.title"),
            description: t("services.software.description"),
        },
        {
            icon: Smartphone,
            title: t("services.mobile.title"),
            description: t("services.mobile.description"),
        },
        {
            icon: Layers,
            title: t("services.saas.title"),
            description: t("services.saas.description"),
        },
        {
            icon: Workflow,
            title: t("services.automation.title"),
            description: t("services.automation.description"),
        },
        {
            icon: Globe,
            title: t("services.web.title"),
            description: t("services.web.description"),
        },
        {
            icon: MessageSquare,
            title: t("services.discord.title"),
            description: t("services.discord.description"),
        },
    ]

    return (
        <section className="relative w-full py-24 lg:py-32 overflow-hidden bg-[#f5f3ef]">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

                {/* Header: 2 columnas */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 mb-16 lg:mb-20">
                    {/* Izquierda: eyebrow + heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-5 h-[1px] bg-[#ff5500]" />
                            <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                                {t("eyebrow")}
                            </span>
                        </div>
                        <h2
                            className="font-title font-medium leading-[0.9] tracking-[-0.04em] text-zinc-900"
                            style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
                        >
                            {t("title")}
                        </h2>
                    </motion.div>

                    {/* Derecha: descripción */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="text-zinc-500 text-base md:text-[17px] leading-relaxed lg:self-end"
                    >
                        {t("description")}
                    </motion.p>
                </div>

                {/* Grid de 6 servicios — separados por líneas */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-200/80">
                    {services.map((service, i) => {
                        const Icon = service.icon
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.07 }}
                                className="bg-[#f5f3ef] p-8 lg:p-10 flex flex-col gap-5 group"
                            >
                                <Icon
                                    size={20}
                                    className="text-zinc-400 group-hover:text-[#ff5500] transition-colors duration-300"
                                />
                                <div className="flex flex-col gap-2">
                                    <h3 className="font-title font-medium text-zinc-900 text-[1.05rem] tracking-tight">
                                        {service.title}
                                    </h3>
                                    <p className="text-zinc-500 text-sm leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
