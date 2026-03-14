"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"

const exploreKeys = ["about", "services", "projects", "process"] as const
const connectLinks = ["Instagram", "LinkedIn", "Twitter", "TikTok"] as const
const legalKeys = ["privacy", "terms"] as const

export function Footer() {
    const t = useTranslations("home.footer")
    const params = useParams()
    const locale = (params?.locale as string) || "es"

    return (
        <footer className="relative z-10 w-full pt-16 pb-10 px-6 md:px-12 border-t border-zinc-800/40 bg-[#050505] overflow-hidden">
            <div className="container mx-auto max-w-7xl">
                {/* Main footer grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10 pb-12 border-b border-zinc-800/30">
                    {/* Logo + description */}
                    <div className="lg:col-span-1">
                        <div className="h-9 w-28 relative opacity-75 mb-4">
                            <Image
                                src="/assets/logos/Velion-03.svg"
                                alt="Velion"
                                fill
                                className="object-contain invert"
                                unoptimized
                            />
                        </div>
                        <p className="text-zinc-500 text-sm leading-relaxed max-w-[200px]">
                            {t("description")}
                        </p>
                    </div>

                    {/* Explorar */}
                    <div>
                        <h4 className="text-white/25 text-[10px] uppercase tracking-[0.25em] font-medium mb-5">
                            {t("exploreTitle")}
                        </h4>
                        <ul className="space-y-3">
                            {exploreKeys.map((key) => (
                                <li key={key}>
                                    <a
                                        href="#"
                                        className="text-zinc-500 text-sm hover:text-white transition-colors duration-200"
                                    >
                                        {t(`exploreLinks.${key}`)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Conectar */}
                    <div>
                        <h4 className="text-white/25 text-[10px] uppercase tracking-[0.25em] font-medium mb-5">
                            {t("connectTitle")}
                        </h4>
                        <ul className="space-y-3">
                            {connectLinks.map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="text-zinc-500 text-sm hover:text-white transition-colors duration-200"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal + CTA */}
                    <div>
                        <h4 className="text-white/25 text-[10px] uppercase tracking-[0.25em] font-medium mb-5">
                            {t("legalTitle")}
                        </h4>
                        <ul className="space-y-3 mb-10">
                            {legalKeys.map((key) => (
                                <li key={key}>
                                    <a
                                        href="#"
                                        className="text-zinc-500 text-sm hover:text-white transition-colors duration-200"
                                    >
                                        {t(`legalLinks.${key}`)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div>
                            <p className="font-title font-medium text-white text-2xl leading-tight tracking-[-0.04em]">
                                {t("ctaTitle")}{" "}
                                <span className="font-serif italic font-normal text-[#ff5500]">
                                    {t("ctaAccent")}
                                </span>
                            </p>
                            <a
                                href={`/${locale}/contacto`}
                                className="inline-flex items-center gap-1.5 mt-3 text-[#ff5500] text-sm hover:underline transition-all duration-200"
                            >
                                {t("ctaButton")}
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <p className="text-zinc-600 text-xs">
                        &copy; {new Date().getFullYear()} {t("copyright")}
                    </p>
                    <p className="text-zinc-700 text-xs">
                        {t("madeIn")}
                    </p>
                </div>
            </div>
        </footer>
    )
}
