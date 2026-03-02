"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { useTranslations } from "next-intl"
import { useParams } from "next/navigation"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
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
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

/* ───────────────────────── Data ───────────────────────── */

interface Industry {
    id: string
    icon: LucideIcon
}

interface Demo {
    id: string
    industry: string
    image: string
    url?: string
}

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

const DEMOS: Demo[] = [
    { id: "finanzas", industry: "profesionales", image: "/projects/infraneet-mockup.png", url: "https://infraneet.netlify.app/" },
    { id: "ecommerce", industry: "saas", image: "/projects/ecommerce-screenshot.png" },
    { id: "ai-analytics", industry: "ia", image: "/projects/erp-screenshot.png" },
    { id: "ecotrack", industry: "sostenibilidad", image: "/projects/realestate-mockup.png" },
    { id: "campus", industry: "educacion", image: "/projects/lms-screenshot.png" },
    { id: "creative", industry: "creativas", image: "/projects/liga-mockup.png" },
    { id: "consultpro", industry: "consultoria", image: "/projects/victoria-highlanders.png" },
    { id: "restaurante", industry: "salud", image: "/projects/booking-mockup.png" },
    { id: "sportclub", industry: "deporte", image: "/projects/fitness-screenshot.png" },
]

const ICON_MAP: Record<string, LucideIcon> = Object.fromEntries(
    INDUSTRIES.map((i) => [i.id, i.icon])
)

/* ───────────────────────── Component ───────────────────────── */

export function Demos() {
    const sectionRef = useRef<HTMLElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const cardRefs = useRef<(HTMLDivElement | null)[]>([])
    const stRef = useRef<ScrollTrigger | null>(null)
    const ctxRef = useRef<gsap.Context | null>(null)
    const [activeIndustry, setActiveIndustry] = useState<string>("all")
    const t = useTranslations("home.demos")
    const params = useParams()
    const locale = (params?.locale as string) || "es"

    /* ── GSAP horizontal scroll (sticky + scrub, sin pin para compatibilidad con Lenis) ── */
    useEffect(() => {
        const section = sectionRef.current
        const track = trackRef.current
        if (!section || !track || !track.parentElement) return

        // Reset track position and section height before recalculating
        gsap.set(track, { x: 0 })
        section.style.height = ""

        // Wait a frame for DOM to settle after locale change
        const rafId = requestAnimationFrame(() => {
            const setHeight = () => {
                const totalScroll = track.scrollWidth - track.parentElement!.offsetWidth
                const isMobile = window.innerWidth < 768
                section.style.height = `${totalScroll + (isMobile ? 0 : window.innerHeight)}px`
            }
            setHeight()

            const ctx = gsap.context(() => {
                const tween = gsap.to(track, {
                    x: () => -(track.scrollWidth - track.parentElement!.offsetWidth),
                    ease: "none",
                    scrollTrigger: {
                        trigger: section,
                        start: "top top",
                        end: "bottom bottom",
                        scrub: 1,
                        invalidateOnRefresh: true,
                        onRefresh: () => setHeight(),
                    },
                })

                stRef.current = tween.scrollTrigger ?? null
            }, section)

            ctxRef.current = ctx
        })

        return () => {
            cancelAnimationFrame(rafId)
            if (ctxRef.current) {
                ctxRef.current.revert()
                ctxRef.current = null
            }
            stRef.current = null
            gsap.set(track, { clearProps: "x" })
            ScrollTrigger.refresh()
        }
    }, [locale])

    /* ── Category click → scroll to card ── */
    const scrollToIndustry = useCallback(
        (industryId: string) => {
            setActiveIndustry(industryId)

            const st = stRef.current
            const track = trackRef.current
            if (!st || !track || !track.parentElement) return

            if (industryId === "all") {
                window.scrollTo({ top: st.start, behavior: "smooth" })
                return
            }

            const idx = DEMOS.findIndex((d) => d.industry === industryId)
            if (idx === -1) return

            const card = cardRefs.current[idx]
            if (!card) return

            const totalScroll = track.scrollWidth - track.parentElement.offsetWidth
            const progress = Math.min(card.offsetLeft / totalScroll, 1)
            const targetY = st.start + progress * (st.end - st.start)

            window.scrollTo({ top: targetY, behavior: "smooth" })
        },
        []
    )

    /* ── Render ── */
    return (
        <section
            ref={sectionRef}
            className="relative"
        >
            <div className="sticky top-[50px] md:top-0 h-[82vh] md:h-screen flex items-center overflow-hidden">
                {/* ── Sidebar: desktop ── */}
                <aside className="hidden md:flex flex-col flex-shrink-0 w-[240px] lg:w-[300px] xl:w-[340px] pl-10 lg:pl-16 xl:pl-20 gap-0.5">
                    {INDUSTRIES.map((ind) => {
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

                {/* ── Sidebar: mobile (horizontal pills) ── */}
                <div className="md:hidden absolute top-[74px] left-0 right-0 z-10 px-5 overflow-x-auto scrollbar-none">
                    <div className="flex gap-2.5 whitespace-nowrap pb-2">
                        {INDUSTRIES.map((ind) => {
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

                {/* ── Horizontal track ── */}
                <div className="flex-1 overflow-hidden h-full flex items-start md:items-center pt-[140px] md:pt-0">
                    <div
                        ref={trackRef}
                        className="flex gap-7 pl-10 md:pl-12 pr-[25vw] will-change-transform"
                    >
                        {DEMOS.map((demo, i) => (
                            <DemoCard
                                key={demo.id}
                                demo={demo}
                                index={i}
                                cardRef={(el) => {
                                    cardRefs.current[i] = el
                                }}
                                t={t}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

/* ───────────────────────── DemoCard ───────────────────────── */

interface DemoCardProps {
    demo: Demo
    index: number
    cardRef: (el: HTMLDivElement | null) => void
    t: ReturnType<typeof useTranslations>
}

function DemoCard({ demo, index, cardRef, t }: DemoCardProps) {
    const Icon = ICON_MAP[demo.industry]
    const features = t.raw(`items.${demo.id}.features`) as string[]
    const Wrapper = demo.url ? "a" : "div"
    const wrapperProps = demo.url ? { href: demo.url, target: "_blank", rel: "noopener noreferrer" } : {}

    return (
        <Wrapper
            {...wrapperProps}
            ref={cardRef as React.Ref<HTMLDivElement & HTMLAnchorElement>}
            className="demo-card-bg flex-shrink-0 w-[calc(100vw-40px)] sm:w-[600px] lg:w-[850px] h-[440px] sm:h-[480px] lg:h-[540px] rounded-3xl border border-[#6b3a14]/25 overflow-hidden flex"
            style={{ contain: "layout paint" }}
        >
            {/* ── Text column ── */}
            <div className="w-full sm:w-[45%] p-7 sm:p-8 lg:p-10 flex flex-col justify-center gap-4 lg:gap-5">
                {/* Type badge */}
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-full border border-[#ff5500]/25 bg-[#ff5500]/10 flex items-center justify-center">
                        {Icon && <Icon className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#ff5500]" />}
                    </div>
                    <span className="text-[10px] lg:text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                        {t(`items.${demo.id}.type`)}
                    </span>
                </div>

                {/* Title */}
                <h3 className="font-title text-[1.6rem] sm:text-[2rem] lg:text-[2.4rem] font-medium leading-[1.05] text-white">
                    {t(`items.${demo.id}.title`)}
                </h3>

                {/* Description */}
                <p className="text-[13px] lg:text-[14.5px] text-white/55 leading-relaxed text-justify hidden sm:block">
                    {t(`items.${demo.id}.description`)}
                </p>

                {/* Feature pills */}
                <div className="flex flex-wrap gap-2.5 mt-2">
                    {features.map((feature) => (
                        <span
                            key={feature}
                            className="border border-white/20 rounded-full px-4 lg:px-5 py-1.5 lg:py-2 text-[12px] lg:text-[13px] text-white/60"
                        >
                            {feature}
                        </span>
                    ))}
                </div>
            </div>

            {/* ── Image column ── */}
            <div className="hidden sm:block w-[55%] p-5 lg:p-6 pl-0">
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                    <Image
                        src={demo.image}
                        alt={t(`items.${demo.id}.title`)}
                        fill
                        className="object-contain"
                        sizes="(max-width: 640px) 0px, (max-width: 1024px) 320px, 470px"
                        loading={index < 2 ? "eager" : "lazy"}
                    />
                </div>
            </div>
        </Wrapper>
    )
}
