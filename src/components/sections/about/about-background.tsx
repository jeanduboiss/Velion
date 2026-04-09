"use client"

import { useTheme } from "next-themes"
import { useState, useEffect, useRef } from "react"
import { AnimatedGradient } from "@/components/ui/stripe-animated-gradient"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
}

const OVERLAY_DARK = {
    background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.2) 100%)",
} as const

const OVERLAY_LIGHT = {
    background: "linear-gradient(to top, rgba(240,244,248,0.8) 0%, rgba(240,244,248,0.4) 40%, transparent 100%)",
} as const

export function AboutBackground() {
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    const bgRef = useRef<HTMLDivElement>(null)
    useEffect(() => setMounted(true), [])

    const isDark = !mounted || resolvedTheme === "dark"

    // Scroll-driven background mode: animated → black at bento midpoint, black through stack
    useEffect(() => {
        if (!mounted || !bgRef.current) return

        const bg = bgRef.current

        let activeTween: gsap.core.Tween | null = null
        const fadeTo = (opacity: number, duration: number) => {
            activeTween?.kill()
            activeTween = gsap.to(bg, { opacity, duration, ease: "power2.inOut", overwrite: true })
        }

        gsap.set(bg, { opacity: 1 })

        // Poll for sections to appear in the DOM
        let ctx: gsap.Context | null = null
        let attempts = 0

        const checkAndInit = setInterval(() => {
            const bentoEl = document.getElementById("about-bento")
            const stackEl = document.getElementById("about-stack")
            attempts++

            if ((bentoEl && stackEl) || attempts >= 20) {
                clearInterval(checkAndInit)

                ctx = gsap.context(() => {
                    const setMode = (mode: "animation" | "black") => {
                        if (mode === "black") {
                            fadeTo(0, 0.8)
                        } else {
                            fadeTo(1, 1.2)
                        }
                    }

                    // Black zone: from midpoint of bento onward (doesn't come back)
                    if (bentoEl) {
                        ScrollTrigger.create({
                            trigger: bentoEl,
                            start: "center 60%",
                            onEnter: () => setMode("black"),
                            onLeaveBack: () => setMode("animation"),
                        })
                    }
                })

                ScrollTrigger.refresh()
            }
        }, 200)

        return () => {
            clearInterval(checkAndInit)
            ctx?.revert()
        }
    }, [mounted])

    return (
        <div ref={bgRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <AnimatedGradient
                color1={isDark ? "#ff5500" : "#4968A9"}
                color2={isDark ? "#8b1a1a" : "#ffffff"}
                color3={isDark ? "#0a0a0a" : "#F0F4F8"}
                color4={isDark ? "#0a0a0a" : "#F0F4F8"}
            />
            {/* Overlay for better text readability */}
            <div className="absolute inset-0" style={isDark ? OVERLAY_DARK : OVERLAY_LIGHT} />

            {/* Subtle glow for depth */}
            <div className={`absolute inset-0 bg-gradient-to-b ${isDark ? "from-transparent to-[#050505]" : "from-transparent to-[#F0F4F8]"} opacity-60`} />
        </div>
    )
}
