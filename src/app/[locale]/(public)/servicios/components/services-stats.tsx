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
        <section className="relative px-6 md:px-16 lg:px-24 py-20 md:py-28">
            <div className="max-w-7xl mx-auto">

                {/* Top rule */}
                <motion.div
                    className="w-full h-px bg-white/[0.07] mb-16 md:mb-20"
                    initial={{ scaleX: 0, transformOrigin: "left" }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                />

                <div className="grid grid-cols-2 lg:grid-cols-4">
                    {items.map((item, i) => (
                        <motion.div
                            key={i}
                            className="flex flex-col gap-3 py-6 lg:py-0 lg:px-10 border-b lg:border-b-0 lg:border-r border-white/[0.06] last:border-0"
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: i * 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <span className="font-title text-[clamp(2.8rem,5.5vw,5rem)] leading-none tracking-[-0.05em] text-white">
                                {item.value}
                            </span>
                            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/30">
                                {item.label}
                            </span>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom rule */}
                <motion.div
                    className="w-full h-px bg-white/[0.07] mt-16 md:mt-20"
                    initial={{ scaleX: 0, transformOrigin: "left" }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                />
            </div>
        </section>
    )
}
