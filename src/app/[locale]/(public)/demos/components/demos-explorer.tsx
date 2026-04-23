"use client"

import { useState, useMemo } from "react"
import { useTranslations } from "next-intl"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { BrowserMockup } from "@/components/ui/device-mockups"
import { ArrowUpRight, ExternalLink, Mail, Layers, UtensilsCrossed, ShoppingBag, Brain, Leaf, GraduationCap, Palette, Briefcase, TrendingUp, Trophy } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

/* ───────────────────────── Types ───────────────────────── */

export interface DemoData {
    slug: string
    industry: string
    title: Record<string, string>
    description: Record<string, string>
    features: string[]
    thumbnail_url: string | null
    preview_url: string | null
}

interface Industry {
    id: string
    icon: LucideIcon
}

const INDUSTRIES: Industry[] = [
    { id: "all",            icon: Layers },
    { id: "salud",          icon: UtensilsCrossed },
    { id: "saas",           icon: ShoppingBag },
    { id: "ia",             icon: Brain },
    { id: "sostenibilidad", icon: Leaf },
    { id: "educacion",      icon: GraduationCap },
    { id: "creativas",      icon: Palette },
    { id: "consultoria",    icon: Briefcase },
    { id: "profesionales",  icon: TrendingUp },
    { id: "deporte",        icon: Trophy },
]

/* ───────────────────────── Component ───────────────────────── */

export function DemosExplorer({ demos, locale }: { demos: DemoData[], locale: string }) {
    const [activeIndustry, setActiveIndustry] = useState<string>("all")
    const t = useTranslations("home.demos")
    const dt = useTranslations("DemosPage.grid")

    const filteredDemos = useMemo(() => {
        if (activeIndustry === "all") return demos
        return demos.filter(d => d.industry === activeIndustry)
    }, [demos, activeIndustry])

    const activeIndustriesList = useMemo(() => 
        INDUSTRIES.filter(ind => ind.id === "all" || demos.some(d => d.industry === ind.id)),
    [demos])

    return (
        <section className="relative w-full px-6 lg:px-16 pb-32">
            <div className="max-w-screen-2xl mx-auto">
                
                {/* ── Top Navigation / Filters ── */}
                <div className="flex flex-col items-center gap-10 mb-20">
                    <div className="flex flex-wrap justify-center gap-3 p-2 rounded-[2.5rem] bg-white/[0.02] backdrop-blur-3xl border border-white/5 shadow-2xl">
                        {activeIndustriesList.map((ind) => {
                            const isActive = activeIndustry === ind.id
                            const Icon = ind.icon
                            return (
                                <button
                                    key={ind.id}
                                    onClick={() => setActiveIndustry(ind.id)}
                                    className={cn(
                                        "relative flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-500 group",
                                        isActive ? "text-white" : "text-white/40 hover:text-white/70"
                                    )}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="active-pill"
                                            className="absolute inset-0 bg-[#ff5500] rounded-full shadow-[0_0_20px_rgba(255,85,0,0.3)]"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <Icon size={14} className="relative z-10" />
                                    <span className="relative z-10 font-title text-[10px] uppercase tracking-[0.2em] font-bold">
                                        {t(`industries.${ind.id}`)}
                                    </span>
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* ── Grid of Demos ── */}
                <motion.div 
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredDemos.map((demo) => (
                            <motion.div
                                key={demo.slug}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <ExplorerCard demo={demo} locale={locale} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* ── Empty State ── */}
                {filteredDemos.length === 0 && (
                    <div className="py-40 text-center">
                        <p className="font-sans text-white/20 uppercase tracking-[0.4em] text-xs">
                            Próximamente más soluciones de élite
                        </p>
                    </div>
                )}

                {/* ── Bottom CTA ── */}
                <div className="mt-40 p-12 lg:p-24 rounded-[3.5rem] bg-white/[0.02] border border-white/5 backdrop-blur-[40px] flex flex-col items-center text-center gap-12 relative overflow-hidden group shadow-3xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#ff5500]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    
                    <div className="w-20 h-20 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-xl shadow-2xl">
                        <Layers className="text-[#ff5500] w-8 h-8" />
                    </div>
                    
                    <div className="flex flex-col gap-6 relative z-10">
                        <h3 className="font-title text-4xl md:text-6xl text-white uppercase tracking-tighter max-w-2xl leading-[0.9]">
                            {dt("ctaTitle")}
                        </h3>
                        <p className="font-sans text-lg text-white/40 font-light max-w-xl mx-auto leading-relaxed">
                            {dt("ctaDescription")}
                        </p>
                    </div>

                    <Link
                        href={`/${locale}/contacto`}
                        className="relative z-10 px-14 py-6 rounded-full bg-[#ff5500] text-white hover:bg-[#ff7a2e] transition-all duration-500 font-sans text-xs uppercase tracking-[0.3em] font-bold shadow-2xl shadow-[#ff5500]/20 active:scale-95"
                    >
                        {dt("ctaButton")}
                    </Link>
                </div>
            </div>
        </section>
    )
}

function ExplorerCard({ demo, locale }: { demo: DemoData, locale: string }) {
    const title = demo.title[locale] || demo.title.es || ''
    const description = demo.description[locale] || demo.description.es || ''
    const t = useTranslations("home.demos")
    const dt = useTranslations("DemosPage.grid")

    return (
        <div className="relative flex flex-col gap-8 group">
            {/* Browser Mockup with Liquid Glass Wrapper */}
            <div className="relative rounded-[2rem] overflow-hidden bg-white/[0.01] border border-white/5 transition-all duration-700 group-hover:border-white/10 group-hover:bg-white/[0.03] group-hover:-translate-y-2 p-2">
                <div className="relative aspect-[16/10] w-full rounded-[1.6rem] overflow-hidden">
                    <BrowserMockup 
                        src={demo.thumbnail_url || undefined} 
                        alt={title} 
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4">
                        {demo.preview_url && (
                            <a
                                href={demo.preview_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-sans text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#ff5500] hover:text-white transition-all duration-300"
                            >
                                <ExternalLink size={14} />
                                {dt("preview")}
                            </a>
                        )}
                        <Link
                            href={`/${locale}/contacto`}
                            className="flex items-center gap-3 px-8 py-4 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white font-sans text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white/20 transition-all duration-300"
                        >
                            <Mail size={14} />
                            {dt("contact")}
                        </Link>
                    </div>
                </div>
            </div>

            {/* Content info */}
            <div className="flex flex-col gap-4 px-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-1 h-1 rounded-full bg-[#ff5500]" />
                        <span className="font-poppins text-[10px] uppercase tracking-[0.3em] text-[#ff5500] font-bold">
                            {t(`industries.${demo.industry}`)}
                        </span>
                    </div>
                    <div className="h-px flex-1 bg-white/5 mx-6" />
                    <span className="font-sans text-[10px] text-white/20 uppercase tracking-[0.2em]">2026</span>
                </div>

                <div className="flex justify-between items-start gap-10">
                    <div className="flex flex-col gap-3 flex-1">
                        <h3 className="font-title text-3xl text-white uppercase tracking-tight leading-none">
                            {title}
                        </h3>
                        <p className="font-sans text-base text-white/40 leading-relaxed font-light line-clamp-2">
                            {description}
                        </p>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 justify-end max-w-[200px]">
                        {demo.features.slice(0, 3).map((f, i) => (
                            <span key={i} className="font-sans text-[8px] uppercase tracking-[0.15em] text-white/30 border border-white/10 px-3 py-1.5 rounded-full bg-white/5">
                                {f}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
