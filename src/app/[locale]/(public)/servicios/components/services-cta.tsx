"use client"

import Link from "next/link"
import { useRef, useEffect } from "react"
import { useTranslations, useLocale } from "next-intl"
import { ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { SplitText } from "gsap/SplitText"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { MagneticButton } from "@/components/motion/magnetic-button"
import { Marquee } from "@/components/ui/marquee"

if (typeof window !== "undefined") {
    gsap.registerPlugin(SplitText, ScrollTrigger)
}

const MARQUEE_WORDS = ["DEVELOPMENT", "DESIGN", "STRATEGY", "ENGINEERING", "SCALE", "LAUNCH"] as const

export function ServicesCTA() {
    const t = useTranslations("servicios.cta")
    const locale = useLocale()
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const el = sectionRef.current
        if (!el) return
        let raf = 0
        const pos = { x: 50, y: 50 }
        const onMove = (e: PointerEvent) => {
            const r = el.getBoundingClientRect()
            pos.x = ((e.clientX - r.left) / r.width) * 100
            pos.y = ((e.clientY - r.top) / r.height) * 100
            if (!raf) {
                raf = requestAnimationFrame(() => {
                    el.style.setProperty("--mx", `${pos.x}%`)
                    el.style.setProperty("--my", `${pos.y}%`)
                    raf = 0
                })
            }
        }
        el.addEventListener("pointermove", onMove)
        return () => {
            el.removeEventListener("pointermove", onMove)
            if (raf) cancelAnimationFrame(raf)
        }
    }, [])

    useGSAP(() => {
        const mm = gsap.matchMedia()
        mm.add(
            {
                reduceMotion: "(prefers-reduced-motion: reduce)",
                normalMotion: "(prefers-reduced-motion: no-preference)",
            },
            (ctx) => {
                const { reduceMotion } = ctx.conditions!
                const lines = gsap.utils.toArray<HTMLElement>(".cta-line")
                const splits = lines.map(l => new SplitText(l, { type: "words,chars" }))

                if (reduceMotion) {
                    splits.forEach(s => gsap.set(s.chars, { opacity: 1, y: 0, scale: 1 }))
                    gsap.set([".cta-desc", ".cta-btn"], { opacity: 1, x: 0, scale: 1, rotate: 0 })
                    return () => splits.forEach(s => s.revert())
                }

                splits.forEach((s, i) => {
                    gsap.from(s.chars, {
                        y: 60,
                        opacity: 0,
                        scale: i === 1 ? 0.85 : 1,
                        stagger: 0.018,
                        duration: 0.9,
                        ease: "power4.out",
                        scrollTrigger: {
                            trigger: lines[i],
                            start: "top 78%",
                            toggleActions: "play none none reverse",
                        },
                    })
                })

                gsap.from(".cta-desc", {
                    opacity: 0,
                    x: -30,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".cta-desc",
                        start: "top 75%",
                        toggleActions: "play none none reverse",
                    },
                })

                gsap.from(".cta-btn", {
                    scale: 0,
                    rotate: -45,
                    duration: 1,
                    ease: "back.out(1.4)",
                    scrollTrigger: {
                        trigger: ".cta-btn",
                        start: "top 82%",
                        toggleActions: "play none none reverse",
                    },
                })

                return () => splits.forEach(s => s.revert())
            }
        )
    }, { scope: sectionRef })

    const [btnWord1, ...btnRest] = t("button").split(" ")
    const btnWord2 = btnRest.join(" ")

    return (
        <section
            ref={sectionRef}
            id="services-cta"
            className="relative w-full min-h-screen overflow-hidden"
            style={{ "--mx": "50%", "--my": "50%" } as React.CSSProperties}
        >
            {/* Grid revealed by spotlight */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(255,255,255,0.055) 0 1px, transparent 1px calc(100% / 24))",
                    maskImage:
                        "radial-gradient(circle 260px at var(--mx) var(--my), black, transparent 72%)",
                    WebkitMaskImage:
                        "radial-gradient(circle 260px at var(--mx) var(--my), black, transparent 72%)",
                }}
            />

            {/* Orange spotlight */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(circle 300px at var(--mx) var(--my), rgba(255,85,0,0.16), transparent 70%)",
                }}
            />

            {/* Bottom vignette */}
            <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

            {/* Corner metadata */}
            <span className="absolute top-4 left-6 z-20 select-none font-mono text-[9px] tracking-[0.3em] uppercase text-white/25">
                EST · LIMA · 2024
            </span>
            <span className="absolute top-4 right-6 z-20 select-none font-mono text-[9px] tracking-[0.3em] uppercase text-white/25">
                001 / CTA
            </span>
            <span className="absolute bottom-4 left-6 z-20 select-none font-mono text-[9px] tracking-[0.3em] uppercase text-white/25">
                V.1 — SERVICES
            </span>
            <span className="hidden md:block absolute bottom-4 right-6 z-20 select-none font-mono text-[9px] tracking-[0.3em] uppercase text-white/25">
                SCROLL · CLICK · BUILD
            </span>

            {/* Top marquee */}
            <div className="absolute top-10 inset-x-0 z-10">
                <Marquee className="[--duration:60s]" repeat={6}>
                    {MARQUEE_WORDS.map(w => (
                        <span key={w} className="mx-8 font-title uppercase text-white/[0.1] text-sm tracking-[0.4em]">
                            {w}
                            <span className="mx-4 text-[#ff5500]/25">※</span>
                        </span>
                    ))}
                </Marquee>
            </div>

            {/* Bottom marquee */}
            <div className="absolute bottom-10 inset-x-0 z-10">
                <Marquee className="[--duration:60s]" repeat={6} reverse>
                    {MARQUEE_WORDS.map(w => (
                        <span key={w} className="mx-8 font-title uppercase text-white/[0.1] text-sm tracking-[0.4em]">
                            {w}
                            <span className="mx-4 text-[#ff5500]/25">※</span>
                        </span>
                    ))}
                </Marquee>
            </div>

            {/* Stage */}
            <div className="relative z-20 min-h-screen flex flex-col justify-center px-6 md:px-16 py-20 md:py-32">
                {/* Eyebrow */}
                <div className="flex items-center gap-4 mb-6 md:mb-10">
                    <div className="w-12 h-px bg-[#ff5500]" />
                    <span className="font-poppins text-[10px] tracking-[0.5em] uppercase text-[#ff5500] font-semibold">
                        {t("eyebrow")}
                    </span>
                </div>

                {/* Headline: 3 stacked lines */}
                <h2 className="flex flex-col leading-[0.88] tracking-tighter">
                    <span
                        className="cta-line font-title font-medium uppercase text-white"
                        style={{ fontSize: "clamp(2.8rem, 9vw, 9rem)" }}
                    >
                        {t("title")}
                    </span>
                    <span
                        className="cta-line font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff8800] to-[#ffaa33] bg-clip-text text-transparent ml-[4vw] md:ml-[8vw]"
                        style={{ fontSize: "clamp(3.2rem, 11vw, 12rem)" }}
                    >
                        {t("titleAccent")}
                    </span>
                    <span
                        className="cta-line font-title font-medium uppercase text-white/30 self-end mr-[4vw]"
                        style={{ fontSize: "clamp(2.8rem, 9vw, 9rem)" }}
                    >
                        {t("titleSuffix")}
                    </span>
                </h2>

                {/* Description + CTA row */}
                <div className="mt-12 md:mt-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
                    <p className="cta-desc font-sans text-white/50 text-lg md:text-xl leading-relaxed max-w-md">
                        {t("description")}
                    </p>

                    <div className="cta-btn shrink-0">
                        <MagneticButton strength={0.45}>
                            <Link
                                href={`/${locale}/contacto`}
                                className="group relative flex flex-col items-center justify-center w-40 h-40 md:w-44 md:h-44 rounded-full bg-[#ff5500] text-white"
                                style={{
                                    boxShadow:
                                        "0 30px 80px rgba(255,85,0,0.28), inset 0 0 0 1px rgba(255,255,255,0.12)",
                                }}
                            >
                                {/* Pulse ring on hover */}
                                <span className="absolute inset-0 rounded-full border border-[#ff5500] opacity-0 scale-100 group-hover:opacity-50 group-hover:scale-[1.3] transition-all duration-700 ease-out pointer-events-none" />
                                <span className="font-title uppercase text-[10px] md:text-[11px] tracking-[0.4em] leading-tight font-bold">
                                    {btnWord1}
                                </span>
                                <span className="font-title uppercase text-[10px] md:text-[11px] tracking-[0.4em] leading-tight font-bold">
                                    {btnWord2}
                                </span>
                                <ArrowUpRight
                                    size={14}
                                    className="absolute top-5 right-5 md:top-6 md:right-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </Link>
                        </MagneticButton>
                    </div>
                </div>
            </div>
        </section>
    )
}
