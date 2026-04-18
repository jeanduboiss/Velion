"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

interface StatItem {
    value: string
    label: string
}

export function ServicesStats() {
    const t = useTranslations("servicios.stats")
    const items = t.raw("items") as StatItem[]

    return (
        <section className="relative px-6 md:px-16 lg:px-24 py-24">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#333333]">
                    {items.map((item, i) => (
                        <motion.div
                            key={i}
                            className="flex flex-col gap-4 py-12 lg:px-10 border-b lg:border-b-0 lg:border-r border-[#333333] last:border-0"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                        >
                            <span className="font-title text-[clamp(3rem,5vw,4.5rem)] leading-none tracking-[-0.04em] text-white">
                                {item.value}
                            </span>
                            <span className="font-mono text-xs tracking-widest uppercase text-[#a1a1aa]">
                                {item.label}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
