"use client"

import { useRef, useState, useCallback, useMemo, useEffect } from "react"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import gsap from "gsap"
import {
    Layers,
    UtensilsCrossed,
    ShoppingBag,
    Brain,
    Leaf,
    GraduationCap,
    Palette,
    Briefcase,
    TrendingUp,
    Trophy,
    ArrowRight,
    ArrowLeft,
    Plus,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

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

/* ───────────────────────── Static data ───────────────────────── */

const INDUSTRIES: Industry[] = [
    { id: "salud",          icon: UtensilsCrossed },
    { id: "saas",           icon: ShoppingBag },
    { id: "ia",             icon: Brain },
    { id: "sostenibilidad", icon: Leaf },
    { id: "educacion",      icon: GraduationCap },
    { id: "creativas",      icon: Palette },
    { id: "consultoria",    icon: Briefcase },
    { id: "profesionales",  icon: TrendingUp },
    { id: "deporte",        icon: Trophy },
    { id: "all",            icon: Layers },
]

/* ───────────────────────── Component ───────────────────────── */

export function Demos({ demos }: { demos: DemoData[] }) {
    const trackRef = useRef<HTMLDivElement>(null)
    const cardRefs = useRef<(HTMLDivElement | HTMLAnchorElement | null)[]>([])
    const [activeIndustry, setActiveIndustry] = useState<string>("salud")
    const [currentIndex, setCurrentIndex] = useState(0)
    const t = useTranslations("home.demos")
    const params = useParams()
    const locale = (params?.locale as string) || "es"

    const sortedDemos = useMemo(() => {
        return [...demos].sort((a, b) => {
            const indexA = INDUSTRIES.findIndex(i => i.id === a.industry)
            const indexB = INDUSTRIES.findIndex(i => i.id === b.industry)
            return indexA - indexB
        })
    }, [demos])

    const activeIndustriesList = useMemo(() => 
        INDUSTRIES.filter(ind => ind.id === "all" || demos.some(d => d.industry === ind.id)),
    [demos])

    const goToIndex = useCallback((idx: number) => {
        const track = trackRef.current
        const card = cardRefs.current[idx]
        if (!track || !card) return

        const targetX = -card.offsetLeft
        gsap.to(track, { x: targetX, duration: 0.8, ease: "power3.out" })
        setCurrentIndex(idx)

        if (idx < sortedDemos.length) {
            setActiveIndustry(sortedDemos[idx].industry)
        } else {
            setActiveIndustry("all")
        }
    }, [sortedDemos])

    const scrollToCategory = useCallback((industryId: string) => {
        if (industryId === "all") {
            goToIndex(sortedDemos.length)
            return
        }

        const firstIndex = sortedDemos.findIndex(d => d.industry === industryId)
        if (firstIndex !== -1) {
            goToIndex(firstIndex)
        }
    }, [sortedDemos, goToIndex])

    const scrollPrev = useCallback(() => {
        goToIndex(Math.max(0, currentIndex - 1))
    }, [currentIndex, goToIndex])

    const scrollNext = useCallback(() => {
        goToIndex(Math.min(sortedDemos.length, currentIndex + 1))
    }, [currentIndex, sortedDemos.length, goToIndex])

    return (
        <section id="demos-section" className="relative py-16 md:py-24 overflow-hidden">
            {/* Mobile View */}
            <div className="md:hidden px-5 mb-8 overflow-x-auto scrollbar-none">
                <div className="flex gap-2.5 whitespace-nowrap pb-2">
                    {activeIndustriesList.map((ind) => {
                        const isActive = activeIndustry === ind.id
                        return (
                            <button
                                key={ind.id}
                                onClick={() => scrollToCategory(ind.id)}
                                className={cn(
                                    "text-[13px] font-title font-medium px-5 py-2.5 rounded-full border transition-all duration-300",
                                    isActive 
                                        ? "text-[#ff5500] border-[#ff5500]/40 bg-[#ff5500]/10" 
                                        : "text-white/40 border-white/5 bg-white/5"
                                )}
                            >
                                {t(`industries.${ind.id}`)}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Desktop View - Main Container Aligned Center */}
            <div className="flex items-center">
                {/* ── Sidebar: desktop ── */}
                <aside className="hidden md:flex flex-col flex-shrink-0 w-[240px] lg:w-[300px] xl:w-[340px] pl-10 lg:pl-16 xl:pl-20 gap-1 z-20">
                    {activeIndustriesList.map((ind) => {
                        const isActive = activeIndustry === ind.id
                        return (
                            <button
                                key={ind.id}
                                onClick={() => scrollToCategory(ind.id)}
                                className="group relative flex items-center text-left whitespace-nowrap transition-all duration-300 font-title font-medium text-[1.1rem] lg:text-[1.3rem] xl:text-[1.4rem] py-[0.55em]"
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="active-indicator"
                                        className="absolute left-0 w-0.5 h-5 rounded-full bg-gradient-to-b from-[#ff5500] to-[#ffaa33] shadow-[0_0_8px_#ff5500]"
                                    />
                                )}
                                <span
                                    className={cn(
                                        "transition-all duration-300 pl-4",
                                        isActive
                                            ? "bg-gradient-to-r from-[#ff5500] to-[#ff8a33] bg-clip-text text-transparent translate-x-2"
                                            : "text-white/60 hover:text-white hover:translate-x-1"
                                    )}
                                >
                                    {t(`industries.${ind.id}`)}
                                </span>
                            </button>
                        )
                    })}
                </aside>

                {/* ── Horizontal track (Pure Clipping Viewport) ── */}
                <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                    <div className="relative overflow-hidden">
                        <div
                            ref={trackRef}
                            className="flex gap-8 pr-[40vw] will-change-transform items-center"
                        >
                            {/* Small initial spacing that will be clipped immediately */}
                            <div className="w-6 md:w-12 shrink-0" />

                            {sortedDemos.map((demo, i) => (
                                <DemoCard
                                    key={demo.slug}
                                    demo={demo}
                                    locale={locale}
                                    index={i}
                                    cardRef={(el: HTMLDivElement | HTMLAnchorElement | null) => {
                                        cardRefs.current[i] = el
                                    }}
                                />
                            ))}
                            
                            {/* ViewAllCard with SAME dimensions as DemoCard */}
                            <ViewAllCard 
                                cardRef={(el: HTMLDivElement | null) => {
                                    cardRefs.current[sortedDemos.length] = el
                                }}
                            />
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center gap-6 pl-6 md:pl-12 mt-10">
                        <div className="flex gap-3">
                            <button
                                onClick={scrollPrev}
                                disabled={currentIndex === 0}
                                className="w-12 h-12 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#ff5500] hover:border-[#ff5500] transition-all duration-500 group disabled:opacity-20"
                            >
                                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={scrollNext}
                                disabled={currentIndex === sortedDemos.length}
                                className="w-12 h-12 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#ff5500] hover:border-[#ff5500] transition-all duration-500 group disabled:opacity-20"
                            >
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                        <div className="hidden md:block h-[1px] w-[32rem] bg-white/10 relative overflow-hidden">
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-[#ff5500] to-[#ff8a33] origin-left"
                                animate={{ scaleX: (currentIndex + 1) / (sortedDemos.length + 1) }}
                                transition={{ type: "spring", stiffness: 100 }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

/* ───────────────────────── DemoCard ───────────────────────── */

interface DemoCardProps {
    demo: DemoData
    locale: string
    index: number
    cardRef: (el: HTMLDivElement | HTMLAnchorElement | null) => void
}

function DemoCard({ demo, locale, index, cardRef }: DemoCardProps) {
    const title = (demo.title as Record<string, string>)[locale] || (demo.title as Record<string, string>).es || ''
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const Wrapper = demo.preview_url ? "a" : "div"
    const wrapperProps = demo.preview_url ? { href: demo.preview_url, target: "_blank", rel: "noopener noreferrer" } : {}
    const imgSrc = demo.thumbnail_url || `https://picsum.photos/seed/${demo.slug}/800/500`

    function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
        const rect = e.currentTarget.getBoundingClientRect()
        setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    }

    const t = useTranslations("home.demos")

    return (
        <Wrapper
            {...wrapperProps}
            ref={cardRef}
            onMouseMove={handleMouseMove}
            className="flex-shrink-0 w-[calc(100vw-4rem)] sm:w-[580px] lg:w-[760px] aspect-[16/10] rounded-[3rem] overflow-hidden group relative bg-zinc-900 border border-white/[0.08] shadow-2xl transition-all duration-700 hover:border-[#ff5500]/30"
        >
            <Image
                src={imgSrc}
                alt={title}
                fill
                className="object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 580px, 760px"
                loading={index < 2 ? "eager" : "lazy"}
            />
            <div 
                className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,85,0,0.12), transparent 45%)` }}
            />
            <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10 md:p-14">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                    <span className="text-[10px] font-mono tracking-[0.5em] uppercase text-[#ff5500] mb-3 block">
                        {t(`industries.${demo.industry}`)}
                    </span>
                    <h3 className="text-3xl md:text-5xl font-title text-white leading-none uppercase tracking-tighter max-w-[80%]">
                        {title}
                    </h3>
                </div>
            </div>
        </Wrapper>
    )
}

/* ───────────────────────── ViewAllCard (Same Size as DemoCard) ───────────────────────── */

function ViewAllCard({ cardRef }: { cardRef: (el: HTMLDivElement | null) => void }) {
    const t = useTranslations("home.demos")

    return (
        <div
            ref={cardRef}
            className="flex-shrink-0 w-[calc(100vw-4rem)] sm:w-[580px] lg:w-[760px] aspect-[16/10] rounded-[3rem] overflow-hidden relative group cursor-pointer"
        >
            {/* Liquid glass base */}
            <div className="absolute inset-0 rounded-[3rem] bg-white/[0.06] backdrop-blur-2xl" />

            {/* Refraction highlight — top edge */}
            <div className="absolute inset-x-0 top-0 h-px rounded-t-[3rem] bg-gradient-to-r from-transparent via-white/40 to-transparent" />

            {/* Inner light — top-left specular */}
            <div className="absolute -top-1/2 -left-1/4 w-3/4 h-3/4 rounded-full bg-white/[0.06] blur-3xl pointer-events-none" />

            {/* Bottom refraction */}
            <div className="absolute inset-x-0 bottom-0 h-px rounded-b-[3rem] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* Outer ring */}
            <div className="absolute inset-0 rounded-[3rem] ring-1 ring-inset ring-white/[0.12]" />

            {/* Hover fill — primary slides up from bottom */}
            <div className="absolute inset-0 rounded-[3rem] bg-primary/80 backdrop-blur-2xl translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />

            {/* Content */}
            <div className="absolute inset-0 z-10 flex flex-col justify-between p-8 sm:p-10">

                {/* Top: empty spacer to push content down */}
                <div />

                {/* Center: headline + label */}
                <div>
                    <h3
                        className="font-title font-black uppercase leading-[0.88] tracking-[-0.02em] text-white"
                        style={{ fontSize: "clamp(2rem, 5.5vw, 3.2rem)" }}
                    >
                        <span className="block">{t('marketplace.viewAllDemos').split(' ').slice(0, 2).join(' ')}</span>
                        <span className="block text-[#ff5500] group-hover:text-white transition-colors duration-500">
                            {t('marketplace.viewAllDemos').split(' ').slice(2).join(' ')}
                        </span>
                    </h3>
                    <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-white/35 group-hover:text-white/60 transition-colors duration-500 mt-3 block">
                        Marketplace
                    </span>
                </div>

                {/* Bottom: rule + cta */}
                <div>
                    <div className="h-px w-full bg-white/[0.08] group-hover:bg-white/20 transition-colors duration-500 mb-4" />
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-white/30 group-hover:text-white/60 transition-colors duration-500">
                            Arsenal completo
                        </span>
                        <ArrowRight
                            size={15}
                            className="text-[#ff5500] group-hover:text-white group-hover:translate-x-1 transition-all duration-300"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
