"use client"

import { useRef, useState, useCallback } from "react"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"
import Image from "next/image"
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
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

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
    { id: "all", icon: Layers },
    { id: "salud", icon: UtensilsCrossed },
    { id: "saas", icon: ShoppingBag },
    { id: "ia", icon: Brain },
    { id: "sostenibilidad", icon: Leaf },
    { id: "educacion", icon: GraduationCap },
    { id: "creativas", icon: Palette },
    { id: "consultoria", icon: Briefcase },
    { id: "profesionales", icon: TrendingUp },
    { id: "deporte", icon: Trophy },
]

const ICON_MAP: Record<string, LucideIcon> = Object.fromEntries(
    INDUSTRIES.map((i) => [i.id, i.icon])
)

/* ───────────────────────── Component ───────────────────────── */

export function Demos({ demos }: { demos: DemoData[] }) {
    const trackRef = useRef<HTMLDivElement>(null)
    const cardRefs = useRef<(HTMLDivElement | null)[]>([])
    const [activeIndustry, setActiveIndustry] = useState<string>("all")
    const [currentIndex, setCurrentIndex] = useState(0)
    const t = useTranslations("home.demos")
    const params = useParams()
    const locale = (params?.locale as string) || "es"

    // Filter industries that have at least one demo
    const activeIndustries = INDUSTRIES.filter(
        (ind) => ind.id === "all" || demos.some((d) => d.industry === ind.id)
    )

    /* ── Animate track to show card at index ── */
    const goToIndex = useCallback((idx: number) => {
        const track = trackRef.current
        const card = cardRefs.current[idx]
        if (!track || !card) return

        const targetX = -card.offsetLeft
        gsap.to(track, { x: targetX, duration: 0.6, ease: "power2.inOut" })
        setCurrentIndex(idx)
        if (demos[idx]) {
            setActiveIndustry(demos[idx].industry)
        }
    }, [demos])

    /* ── Category click → scroll to first card of that industry ── */
    const scrollToIndustry = useCallback(
        (industryId: string) => {
            setActiveIndustry(industryId)

            if (industryId === "all") {
                goToIndex(0)
                return
            }

            const idx = demos.findIndex((d) => d.industry === industryId)
            if (idx !== -1) {
                goToIndex(idx)
            }
        },
        [demos, goToIndex]
    )

    /* ── Arrow navigation ── */
    const scrollPrev = useCallback(() => {
        goToIndex(Math.max(0, currentIndex - 1))
    }, [currentIndex, goToIndex])

    const scrollNext = useCallback(() => {
        goToIndex(Math.min(demos.length - 1, currentIndex + 1))
    }, [currentIndex, demos.length, goToIndex])

    /* ── Render ── */
    return (
        <section className="relative py-16 md:py-24">
            {/* ── Mobile: horizontal pills ── */}
            <div className="md:hidden px-5 mb-6 overflow-x-auto scrollbar-none">
                <div className="flex gap-2.5 whitespace-nowrap pb-2">
                    {activeIndustries.map((ind) => {
                        const isActive = activeIndustry === ind.id
                        return (
                            <button
                                key={ind.id}
                                onClick={() => scrollToIndustry(ind.id)}
                                className={`
                                    text-[13px] font-title font-medium px-4 py-2 rounded-full border
                                    transition-all duration-300
                                    ${
                                        isActive
                                            ? "text-[#ff5500] border-[#ff5500]/30 bg-[#ff5500]/8"
                                            : "text-white/50 border-white/10 hover:text-white/70"
                                    }
                                `}
                            >
                                {t(`industries.${ind.id}`)}
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className="flex items-center overflow-hidden">
                {/* ── Sidebar: desktop ── */}
                <aside className="hidden md:flex flex-col flex-shrink-0 w-[240px] lg:w-[300px] xl:w-[340px] pl-10 lg:pl-16 xl:pl-20 gap-0.5">
                    {activeIndustries.map((ind) => {
                        const isActive = activeIndustry === ind.id
                        return (
                            <button
                                key={ind.id}
                                onClick={() => scrollToIndustry(ind.id)}
                                className="group text-left whitespace-nowrap transition-colors duration-300 font-title font-medium text-[1.05rem] lg:text-[1.2rem] xl:text-[1.3rem] leading-[2.1] lg:leading-[2.2]"
                            >
                                <span
                                    className={`
                                        relative inline-block transition-all duration-300
                                        ${isActive
                                            ? "bg-gradient-to-r from-[#ff5500] to-[#ff8a33] bg-clip-text text-transparent"
                                            : "text-white/85 group-hover:text-white"
                                        }
                                    `}
                                >
                                    {t(`industries.${ind.id}`)}
                                    {isActive && (
                                        <span className="absolute -bottom-0.5 left-0 w-full h-[2px] bg-gradient-to-r from-[#ff5500] to-[#ff8a33]" />
                                    )}
                                </span>
                                {isActive && (
                                    <ArrowRight className="inline ml-2 w-4 h-4 lg:w-[18px] lg:h-[18px] -mt-0.5 text-[#ff5500]" />
                                )}
                            </button>
                        )
                    })}
                </aside>

                {/* ── Horizontal track ── */}
                <div className="flex-1 overflow-hidden flex flex-col">
                    <div className="flex items-center">
                        <div
                            ref={trackRef}
                            className="flex gap-7 pl-6 md:pl-12 pr-[25vw] will-change-transform"
                        >
                            {demos.map((demo, i) => (
                                <DemoCard
                                    key={demo.slug}
                                    demo={demo}
                                    locale={locale}
                                    index={i}
                                    cardRef={(el) => {
                                        cardRefs.current[i] = el
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* ── Navigation Buttons ── */}
                    <div className="flex gap-3 pl-6 md:pl-12 mt-6">
                        <button
                            onClick={scrollPrev}
                            disabled={currentIndex === 0}
                            className="w-10 h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white hover:bg-[#ff5500] hover:border-[#ff5500] transition-all duration-300 group disabled:opacity-30 disabled:hover:bg-white/5 disabled:hover:border-white/20"
                            aria-label="Anterior demo"
                        >
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                        </button>
                        <button
                            onClick={scrollNext}
                            disabled={currentIndex === demos.length - 1}
                            className="w-10 h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white hover:bg-[#ff5500] hover:border-[#ff5500] transition-all duration-300 group disabled:opacity-30 disabled:hover:bg-white/5 disabled:hover:border-white/20"
                            aria-label="Siguiente demo"
                        >
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                        </button>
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
    cardRef: (el: HTMLDivElement | null) => void
}

function DemoCard({ demo, locale, index, cardRef }: DemoCardProps) {
    const title = (demo.title as Record<string, string>)[locale] || (demo.title as Record<string, string>).es || ''
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    
    const Wrapper = demo.preview_url ? "a" : "div"
    const wrapperProps = demo.preview_url ? { href: demo.preview_url, target: "_blank", rel: "noopener noreferrer" } : {}

    const imgSrc = demo.thumbnail_url || `https://picsum.photos/seed/${demo.slug}/800/500`

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect()
        setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    }

    return (
        <Wrapper
            {...wrapperProps}
            ref={cardRef as React.Ref<HTMLDivElement & HTMLAnchorElement>}
            onMouseMove={handleMouseMove}
            className="flex-shrink-0 w-[calc(100vw-3rem)] sm:w-[560px] lg:w-[720px] aspect-[16/10] rounded-[2.5rem] overflow-hidden group relative bg-[#0a0a0a] border border-white/[0.06] shadow-2xl transition-all duration-700 hover:border-white/[0.12] hover:shadow-[#ff5500]/5"
        >
            {/* Project Image - Pure Foreground */}
            <Image
                src={imgSrc}
                alt={title}
                fill
                className="object-cover object-top transition-transform duration-1000 group-hover:scale-[1.04]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 560px, 720px"
                loading={index < 2 ? "eager" : "lazy"}
            />

            {/* Spotlight effect */}
            <div 
                className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                    background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,85,0,0.08), transparent 50%)`
                }}
            />
            
            {/* Information Overlay */}
            <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 md:p-12">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                    <span className="text-[10px] font-mono tracking-[0.4em] uppercase text-[#ff5500] mb-2 block">
                        {demo.industry}
                    </span>
                    <h3 className="text-2xl md:text-4xl font-title text-white leading-tight uppercase tracking-tighter">
                        {title}
                    </h3>
                </div>
            </div>

            {/* Subtle Glare */}
            <div className="absolute inset-0 z-30 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" />
        </Wrapper>
    )
}
