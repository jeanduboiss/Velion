"use client"

import { useRef, useEffect } from "react"
import dynamic from "next/dynamic"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Hero } from "./hero"
import { WhatWeDo } from "./what-we-do"
import { SectionReveal } from "@/components/motion/section-reveal"
import { AnimatedGradient } from "@/components/ui/stripe-animated-gradient"
import type { DemoData } from "./demos"

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
}

const Demos = dynamic(
    () => import("./demos").then((m) => ({ default: m.Demos })),
    { ssr: false }
)

// -- Static style constants --
const BG_STYLE = {
    zIndex: 0,
    background: "radial-gradient(ellipse 80% 60% at 50% 30%, #3a1a0a 0%, #1a0a04 40%, #050505 100%)",
} as const

const OVERLAY_GRADIENT = {
    background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.1) 100%)",
} as const

const CONTENT_Z = { zIndex: 1 } as const

interface Props {
    demos: DemoData[]
    showWhatWeDo: boolean
}

export function HeroCredoWrapper({ demos, showWhatWeDo }: Props) {
    const containerRef = useRef<HTMLDivElement>(null)
    const bgRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const container = containerRef.current
        const bg = bgRef.current
        if (!container || !bg) return

        // Single tween ref — kill previous before starting new one
        let activeTween: gsap.core.Tween | null = null
        const fadeTo = (opacity: number, duration: number) => {
            activeTween?.kill()
            activeTween = gsap.to(bg, { opacity, duration, ease: "power2.inOut", overwrite: true })
        }

        const ctx = gsap.context(() => {
            // 1. Fade gradient out when scrolling past hero
            ScrollTrigger.create({
                trigger: container,
                start: "50% top",
                onEnter: () => fadeTo(0, 0.6),
                onLeaveBack: () => fadeTo(1, 0.6),
            })

            // 2. Fade gradient back in at process section
            const processEl = document.getElementById("process-section")
            if (processEl) {
                ScrollTrigger.create({
                    trigger: processEl,
                    start: "25% bottom",
                    onEnter: () => fadeTo(1, 0.8),
                    onLeaveBack: () => fadeTo(0, 0.6),
                })
            }

            // 3. Fade gradient out after tech stack (before testimonials)
            const testimonialsEl = document.getElementById("testimonials-section")
            if (testimonialsEl) {
                ScrollTrigger.create({
                    trigger: testimonialsEl,
                    start: "-200px bottom",
                    onEnter: () => fadeTo(0, 0.5),
                    onLeaveBack: () => fadeTo(1, 0.8),
                })

                // 4. Fade gradient back in at testimonials (same logic as process)
                ScrollTrigger.create({
                    trigger: testimonialsEl,
                    start: "25% bottom",
                    onEnter: () => fadeTo(1, 0.8),
                    onLeaveBack: () => fadeTo(0, 0.6),
                })

                // 5. Fade gradient out at end of testimonials
                ScrollTrigger.create({
                    trigger: testimonialsEl,
                    start: "80% top",
                    onEnter: () => fadeTo(0, 0.6),
                    onLeaveBack: () => fadeTo(1, 0.8),
                })
            }
        }, container)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className="relative w-full">
            {/* Animated gradient background */}
            <div
                ref={bgRef}
                className="fixed inset-0 pointer-events-none transform-gpu"
                style={BG_STYLE}
            >
                <AnimatedGradient
                    color1="#ff5500"
                    color2="#8b1a1a"
                    color3="#2a5c8a"
                    color4="#0a0a0a"
                />
                <div className="absolute inset-0" style={OVERLAY_GRADIENT} />
            </div>

            {/* Contenido: Hero + Demos + WhatWeDo */}
            <div className="relative" style={CONTENT_Z}>
                <Hero />
                <Demos demos={demos} />
                {showWhatWeDo && (
                    <SectionReveal>
                        <WhatWeDo />
                    </SectionReveal>
                )}
            </div>
        </div>
    )
}
