"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"
import { ArrowUpRight } from "lucide-react"

export function ServicesCTA() {
    const t = useTranslations("servicios.cta")
    const params = useParams()
    const locale = params?.locale as string

    return (
        <section className="py-24 md:py-48 px-6">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    className="relative rounded-[3.5rem] p-12 md:p-24 overflow-hidden border border-white/[0.07]"
                    style={{
                        background: "linear-gradient(155deg, rgba(22,18,28,0.97) 0%, rgba(35,28,45,0.95) 50%, rgba(16,22,40,0.95) 100%)",
                    }}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>

                    {/* Orbs decorativos */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ff5500]/[0.07] blur-[120px] rounded-full pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#4968a9]/[0.06] blur-[100px] rounded-full pointer-events-none" />

                    {/* Grain overlay */}
                    <div className="absolute inset-0 opacity-[0.025] rounded-[3.5rem] overflow-hidden pointer-events-none"
                         style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />

                    <div className="relative z-10 flex flex-col items-center text-center">
                        {/* Eyebrow */}
                        <span className="font-mono text-[10px] tracking-[0.5em] uppercase text-[#ff5500] mb-8">
                            {t("eyebrow")}
                        </span>

                        {/* Heading */}
                        <h2 className="font-title text-4xl md:text-6xl lg:text-7xl text-white mb-8 leading-tight tracking-tighter">
                            {t("title")}{" "}
                            <em className="not-italic font-serif font-normal text-transparent bg-gradient-to-r from-[#ff5500] to-[#ffaa33] bg-clip-text">
                                {t("titleAccent")}
                            </em>
                            {t("titleSuffix")}
                        </h2>

                        {/* Description */}
                        <p className="text-white/35 text-lg md:text-xl max-w-2xl mb-14 leading-relaxed font-light">
                            {t("description")}
                        </p>

                        {/* CTA Button */}
                        <Link href={`/${locale}/contacto`}>
                            <motion.div
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.97 }}
                                className="group relative flex items-center gap-3 px-10 py-5 bg-[#ff5500] text-white rounded-2xl font-title font-bold text-lg overflow-hidden"
                                style={{ boxShadow: "0 20px 60px rgba(255,85,0,0.22), 0 0 0 1px rgba(255,85,0,0.3)" }}>

                                {/* Hover shine */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full"
                                    whileHover={{ translateX: "200%" }}
                                    transition={{ duration: 0.6 }}
                                />

                                <span className="relative">{t("button")}</span>
                                <ArrowUpRight size={20} className="relative transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </motion.div>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
