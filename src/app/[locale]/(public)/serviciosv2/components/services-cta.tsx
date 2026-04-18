"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"

export function ServicesCTA() {
    const t = useTranslations("servicios.cta")
    const params = useParams()
    const locale = params?.locale as string

    return (
        <section className="py-24 md:py-40 px-6 border-t border-white/10">
            <div className="container mx-auto max-w-4xl text-center">
                <motion.div
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    {/* Eyebrow */}
                    <span className="font-mono text-xs tracking-widest uppercase text-[#c2210f] mb-8">
                        {t("eyebrow")}
                    </span>

                    {/* Heading */}
                    <h2 className="font-title text-5xl md:text-7xl lg:text-[6rem] text-white mb-10 leading-[0.9] tracking-[-0.04em] uppercase">
                        {t("title")}{" "}
                        <em className="font-serif italic font-normal text-transparent bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text lowercase">
                            {t("titleAccent")}
                        </em>
                        {t("titleSuffix")}
                    </h2>

                    {/* Description */}
                    <p className="text-[#a1a1aa] text-xl md:text-2xl max-w-2xl mb-14 leading-relaxed font-sans">
                        {t("description")}
                    </p>

                    {/* Minimalist CTA Button */}
                    <Link 
                        href={`/${locale}/contacto`}
                        className="group inline-flex items-center gap-4 bg-white text-black px-10 py-5 font-title text-2xl uppercase tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2210f] transition-transform hover:scale-[1.02] active:scale-95"
                    >
                        <span>{t("button")}</span>
                        <div className="w-8 h-[2px] bg-black group-hover:w-12 transition-all duration-300" />
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
