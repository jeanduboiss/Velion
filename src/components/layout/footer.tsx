"use client"

import Image from "next/image"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"
import { AvatarCircles } from "@/components/ui/avatar-circles"

const avatars = [
    { imageUrl: "https://avatars.githubusercontent.com/u/16860528", profileUrl: "#" },
    { imageUrl: "https://avatars.githubusercontent.com/u/20110627", profileUrl: "#" },
    { imageUrl: "https://avatars.githubusercontent.com/u/106103625", profileUrl: "#" },
    { imageUrl: "https://avatars.githubusercontent.com/u/59228569", profileUrl: "#" },
    { imageUrl: "https://avatars.githubusercontent.com/u/59442788", profileUrl: "#" },
]

const sitemapKeys = ["home", "pricing", "login", "signup"] as const
const companyKeys = ["licensing", "terms", "privacy", "cookies"] as const
const contactKeys = ["faq", "support"] as const

export function Footer() {
    const t = useTranslations("home.footer")
    const params = useParams()
    const locale = (params?.locale as string) || "es"

    return (
        <footer className="relative z-10 w-full bg-[#050505] overflow-hidden">
            {/* CTA Section */}
            <div className="flex flex-col items-center justify-center text-center px-6 py-24 sm:py-32 lg:py-40 border-b border-zinc-800/30">
                <h2 className="font-title text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium text-white max-w-2xl leading-[1.15] tracking-[-0.02em]">
                    {t("ctaHeadline")}
                </h2>

                <div className="flex items-center gap-3 mt-6 text-zinc-500 text-sm">
                    <AvatarCircles avatarUrls={avatars} numPeople={295} className="[&_img]:border-[#050505] [&_a:last-child]:border-[#050505] [&_a:last-child]:bg-zinc-800 [&_a:last-child]:text-white" />
                    <span>{t("ctaMembersCount")}</span>
                </div>

                <Link
                    href={`/${locale}/auth/register`}
                    className="mt-8 px-8 py-3 bg-white text-black text-sm font-medium rounded-lg hover:bg-zinc-200 transition-colors"
                >
                    {t("ctaButton")}
                </Link>
            </div>

            {/* Footer Grid */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 pt-14 pb-0">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 pb-14">
                    {/* Sitemap */}
                    <div>
                        <h4 className="text-zinc-600 text-[10px] uppercase tracking-[0.2em] font-medium mb-5">
                            {t("sitemapTitle")}
                        </h4>
                        <ul className="space-y-3">
                            {sitemapKeys.map((key) => (
                                <li key={key}>
                                    <a href="#" className="text-white text-sm hover:underline">
                                        {t(`sitemapLinks.${key}`)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-zinc-600 text-[10px] uppercase tracking-[0.2em] font-medium mb-5">
                            {t("companyTitle")}
                        </h4>
                        <ul className="space-y-3">
                            {companyKeys.map((key) => (
                                <li key={key}>
                                    <a href="#" className="text-white text-sm hover:underline">
                                        {t(`companyLinks.${key}`)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-zinc-600 text-[10px] uppercase tracking-[0.2em] font-medium mb-5">
                            {t("contactTitle")}
                        </h4>
                        <ul className="space-y-3">
                            {contactKeys.map((key) => (
                                <li key={key}>
                                    <a href="#" className="text-white text-sm hover:underline">
                                        {t(`contactLinks.${key}`)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="col-span-2 md:col-span-1">
                        <h4 className="text-zinc-600 text-[10px] uppercase tracking-[0.2em] font-medium mb-5">
                            {t("newsletterTitle")}
                        </h4>
                        <p className="text-white text-sm mb-5">
                            {t("newsletterDescription")}
                        </p>
                        <div className="flex flex-col gap-3">
                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    placeholder={t("newsletterFirstName")}
                                    className="flex-1 min-w-0 bg-transparent border-b border-zinc-700 text-white text-sm py-2 outline-none focus:border-zinc-400 transition-colors placeholder:text-zinc-600"
                                />
                                <input
                                    type="email"
                                    placeholder={t("newsletterEmail")}
                                    className="flex-1 min-w-0 bg-transparent border-b border-zinc-700 text-white text-sm py-2 outline-none focus:border-zinc-400 transition-colors placeholder:text-zinc-600"
                                />
                            </div>
                            <button className="self-start px-5 py-2 border border-zinc-600 text-white text-sm rounded hover:bg-white hover:text-black transition-colors">
                                {t("newsletterButton")}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom section: watermark + bottom bar stacked */}
                <div className="-mt-2 -mx-6 md:-mx-12">
                    {/* Watermark — in flow */}
                    <div className="flex items-end justify-between pointer-events-none select-none overflow-visible">
                        <span className="font-title text-[26vw] font-medium text-zinc-800/50 leading-[0.7] whitespace-nowrap tracking-[-0.04em] -ml-[4.5vw]">
                            velion
                        </span>
                        <div className="h-[22vw] w-[22vw] relative opacity-[0.08] -mr-[6vw] flex-shrink-0 translate-y-[23%]">
                            <Image
                                src="/assets/logos/Velion-03.svg"
                                alt=""
                                fill
                                className="object-contain invert"
                                unoptimized
                            />
                        </div>
                    </div>

                    {/* Bottom bar — naturally below watermark */}
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3 px-6 md:px-12 pt-5 pb-4 text-[11px] uppercase tracking-[0.15em] text-zinc-600 font-mono">
                        <p>&copy; {new Date().getFullYear()} {t("copyright")}</p>
                        <p>{t("socials")}</p>
                        <p>{t("madeBy")}</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
