"use client"

import Link from "next/link"
import { useRef } from "react"
import { useTranslations, useLocale } from "next-intl"
import { ArrowUpRight } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"
import { MagneticButton } from "@/components/motion/magnetic-button"

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, SplitText)
}

export function GetInTouchCTA() {
    const t = useTranslations("GetInTouch")
    const locale = useLocale()
    const sectionRef = useRef<HTMLElement>(null)

    useGSAP(() => {
        const mm = gsap.matchMedia()
        mm.add({ reduceMotion: "(prefers-reduced-motion: reduce)" }, (ctx) => {
            const { reduceMotion } = ctx.conditions!
            const headline = sectionRef.current?.querySelector<HTMLElement>(".git-title")
            if (!headline) return
            const split = new SplitText(headline, { type: "chars" })

            if (reduceMotion) {
                gsap.set([".git-eyebrow", split.chars, ".git-btn"], { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 })
                return () => split.revert()
            }

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 78%",
                    toggleActions: "play none none reverse",
                },
            })

            tl.from(".git-eyebrow", { opacity: 0, x: -20, duration: 0.7, ease: "power3.out" })
              .from(split.chars, { y: 80, opacity: 0, stagger: 0.015, duration: 0.9, ease: "power4.out" }, "-=0.4")
              .from(".git-btn", { scale: 0, rotate: -30, duration: 0.9, ease: "back.out(1.6)" }, "-=0.6")

            return () => split.revert()
        })
    }, { scope: sectionRef })

    return (
        <section
            ref={sectionRef}
            className="relative w-full py-24 md:py-32"
        >
            <div className="max-w-[1400px] mx-auto px-5 md:px-10">
                <div className="relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden">
                    {/* Glass base */}
                    <div className="absolute inset-0 bg-white/[0.07] backdrop-blur-2xl" />
                    {/* Top refraction edge */}
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                    {/* Specular glow — top-left */}
                    <div className="absolute -top-1/2 -left-1/4 w-3/4 h-3/4 rounded-full bg-white/[0.06] blur-3xl pointer-events-none" />
                    {/* Bottom refraction edge */}
                    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/[0.15] to-transparent" />
                    {/* Outer ring */}
                    <div className="absolute inset-0 rounded-[2rem] md:rounded-[2.5rem] ring-1 ring-inset ring-white/[0.15]" />

                    <div className="relative z-10 p-8 md:p-14 lg:p-16">
                    <div className="flex flex-col gap-10 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-12">
                        <div className="flex flex-col gap-8 md:gap-12">
                            <div className="git-eyebrow flex items-center gap-3">
                                <span className="w-10 h-px bg-[#ff5500]/70 shrink-0" />
                                <span className="font-poppins text-[10px] tracking-[0.45em] uppercase text-white/45 font-medium">
                                    {t("eyebrow")}
                                </span>
                            </div>

                            <h2
                                className="git-title font-title font-medium text-white leading-[0.85] tracking-[-0.03em]"
                                style={{ fontSize: "clamp(3rem, 10vw, 8.5rem)" }}
                            >
                                {t("title")}
                            </h2>
                        </div>

                        <div className="git-btn self-end md:self-center">
                            <MagneticButton strength={0.4}>
                                <Link
                                    href={`/${locale}/contacto`}
                                    aria-label={t("ariaButton")}
                                    className="group relative flex items-center justify-center w-[72px] h-[72px] md:w-[96px] md:h-[96px] rounded-full bg-white text-black transition-transform duration-500 hover:scale-[1.06]"
                                >
                                    <span className="absolute inset-0 rounded-full border border-[#ff5500]/35 opacity-0 group-hover:opacity-100 group-hover:scale-[1.18] transition-all duration-500 pointer-events-none" />
                                    <ArrowUpRight size={28} strokeWidth={1.75} />
                                </Link>
                            </MagneticButton>
                        </div>
                    </div>
                    </div>
                </div>

                <div className="md:hidden mt-10 px-2 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <span className="w-10 h-px bg-[#ff5500]/70 shrink-0" />
                        <span className="font-poppins text-[10px] tracking-[0.45em] uppercase text-white/45 font-medium">
                            {t("studioLabel")}
                        </span>
                    </div>
                    <p className="font-sans text-white/55 text-base leading-relaxed max-w-xs">
                        {t("studioBody")}
                    </p>
                </div>
            </div>
        </section>
    )
}
