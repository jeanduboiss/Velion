"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"

export function ProcessCTA() {
    const t = useTranslations("home.process.cta")
    const params = useParams()
    const locale = params?.locale as string

    return (
        <section className="py-24 md:py-48 px-6">
            <div className="container mx-auto max-w-5xl">
                <div
                    className="relative rounded-[3.5rem] p-12 md:p-24 overflow-hidden border border-white/[0.08]"
                    style={{
                        background: "linear-gradient(165deg, rgba(28,23,30,0.8) 0%, rgba(37,32,41,0.6) 100%)",
                        backdropFilter: "blur(20px) saturate(140%)",
                    }}
                >
                    {/* Decorative Atmosphere */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff5500]/10 blur-[100px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#4968a9]/10 blur-[80px] pointer-events-none" />

                    <div className="relative z-10 flex flex-col items-center text-center">
                        <span className="text-[#ff5500] font-mono text-[10px] tracking-[0.5em] uppercase mb-8">
                            {t("eyebrow")}
                        </span>

                        <h2 className="font-title text-4xl md:text-7xl text-white mb-8 leading-tight tracking-tighter">
                            {t("title")} <span className="font-serif italic font-normal text-[#ff5500]">{t("titleAccent")}</span> {t("titleSuffix")}
                        </h2>

                        <p className="text-white/40 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
                            {t("description")}
                        </p>

                        <Link href={`/${locale}/contacto`}>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-5 bg-[#ff5500] text-white rounded-2xl font-title font-bold text-lg hover:bg-[#e04800] transition-colors shadow-[0_20px_50px_rgba(255,85,0,0.2)]"
                            >
                                {t("button")}
                            </motion.div>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}
