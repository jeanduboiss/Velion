"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

interface WhyItem {
    title: string
    body: string
}

export function ServicesWhy() {
    const t = useTranslations("servicios.why")
    const items = t.raw("items") as WhyItem[]

    return (
        <section className="relative px-6 md:px-16 lg:px-24 py-24 md:py-32 border-t border-white/10">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <motion.div
                    className="mb-16 md:mb-24"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-8 h-[2px] bg-[#e87121]" />
                        <span className="font-mono text-xs tracking-widest uppercase text-[#e87121]">
                            {t("eyebrow")}
                        </span>
                    </div>
                    <h2 className="font-title font-medium text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] tracking-[-0.04em] text-white">
                        {t("title")}{" "}
                        <br className="hidden md:block" />
                        <span className="font-serif italic font-normal text-transparent bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text">
                            {t("titleAccent")}
                        </span>
                    </h2>
                </motion.div>

                {/* Brutalist Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 border border-[#333333]">
                    {items.map((item, i) => (
                        <motion.div
                            key={i}
                            className="p-8 md:p-12 border-b md:border-b-0 border-[#333333] md:[&:nth-child(1)]:border-b md:[&:nth-child(2)]:border-b md:[&:nth-child(odd)]:border-r flex flex-col gap-6"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                        >
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <h3 className="font-title text-2xl md:text-3xl text-white tracking-tight">
                                    {item.title}
                                </h3>
                                <span className="font-mono text-xs text-[#333333] leading-none pt-2">0{i + 1}</span>
                            </div>
                            <p className="text-[#a1a1aa] text-lg leading-relaxed font-sans max-w-[90%]">
                                {item.body}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
