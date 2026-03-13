"use client"

import { useRef, useEffect } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Hero } from "./hero"
import { WhatWeDo } from "./what-we-do"
import { SectionReveal } from "@/components/motion/section-reveal"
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

        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: container,
                start: "25% top",
                onEnter: () => {
                    gsap.to(bg, {
                        opacity: 0,
                        duration: 0.6,
                        ease: "power2.inOut",
                    })
                },
                onLeaveBack: () => {
                    gsap.to(bg, {
                        opacity: 1,
                        duration: 0.6,
                        ease: "power2.inOut",
                    })
                },
            })
        }, container)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className="relative w-full">
            {/* Imagen de fondo fija */}
            <div
                ref={bgRef}
                className="fixed top-0 left-0 w-full h-screen pointer-events-none transform-gpu"
                style={BG_STYLE}
            >
                <Image
                    src="/assets/backgrounds/hero-bg.jpg"
                    alt=""
                    fill
                    className="object-cover transform-gpu"
                    priority
                    quality={80}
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
