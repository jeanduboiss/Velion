"use client"

import { useRef, useEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTheme } from "next-themes"
import { AnimatedGradient } from "@/components/ui/stripe-animated-gradient"

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
}

const BG_STYLE_DARK = {
    zIndex: 0,
    background: "radial-gradient(ellipse 80% 60% at 50% 30%, #3a1a0a 0%, #1a0a04 40%, #000000 100%)",
} as const

const BG_STYLE_LIGHT = {
    zIndex: 0,
    background: "radial-gradient(ellipse 80% 60% at 50% 30%, #3d5a8a 0%, #5b7fad 40%, #F0F4F8 100%)",
} as const

const OVERLAY_DARK = {
    background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.2) 100%)",
} as const

const OVERLAY_LIGHT = {
    background: "linear-gradient(to top, rgba(240,244,248,0.7) 0%, rgba(240,244,248,0.3) 40%, transparent 100%)",
} as const

const CONTENT_Z = { zIndex: 1 } as const

interface HeroCredoWrapperProps {
    children: React.ReactNode
}

export function HeroCredoWrapper({ children }: HeroCredoWrapperProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const bgRef = useRef<HTMLDivElement>(null)
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    const isDark = !mounted || resolvedTheme === "dark"

    useEffect(() => {
        if (!mounted) return
        
        const container = containerRef.current
        const bg = bgRef.current
        if (!container || !bg) return

        let activeTween: gsap.core.Tween | null = null
        const fadeTo = (opacity: number, duration: number) => {
            activeTween?.kill()
            activeTween = gsap.to(bg, { opacity, duration, ease: "power2.inOut", overwrite: true })
        }

        // Encender fondo inicialmente
        gsap.set(bg, { opacity: 1 })

        const initTriggers = () => {
            const ctx = gsap.context(() => {
                const setBackgroundMode = (mode: "animation" | "black") => {
                    if (mode === "black") {
                        fadeTo(0, 0.8)
                        document.body.setAttribute("data-background", "black")
                    } else {
                        fadeTo(1, 1.2)
                        document.body.removeAttribute("data-background")
                    }
                }

                // 1. ZONA NEGRA: SERVICIOS → PROYECTOS
                const servicesEl = document.getElementById("what-we-do-section")
                const projectsEl = document.getElementById("projects-section")
                
                if (servicesEl && projectsEl) {
                    ScrollTrigger.create({
                        trigger: servicesEl,
                        endTrigger: projectsEl,
                        start: "top 65%",
                        end: "bottom 35%",
                        onEnter: () => setBackgroundMode("black"),
                        onEnterBack: () => setBackgroundMode("black"),
                        onLeave: () => setBackgroundMode("animation"),
                        onLeaveBack: () => setBackgroundMode("animation"),
                    })
                }

                // 2. ZONA ANIMADA: PROCESO + HERRAMIENTAS (trigger independiente en cada sección)
                const processEl = document.getElementById("process-section")
                const techstackEl = document.getElementById("techstack-section")

                if (processEl) {
                    ScrollTrigger.create({
                        trigger: processEl,
                        start: "top 75%",
                        onEnter: () => setBackgroundMode("animation"),
                        onEnterBack: () => setBackgroundMode("animation"),
                    })
                }

                if (techstackEl) {
                    ScrollTrigger.create({
                        trigger: techstackEl,
                        start: "top 80%",
                        onEnter: () => setBackgroundMode("animation"),
                        onEnterBack: () => setBackgroundMode("animation"),
                    })
                }

                // La sección de testimonios mantiene el fondo animado hasta el final
            }, container)

            ScrollTrigger.refresh()
            return ctx
        }

        // Polling para esperar a que las secciones lazy-loaded aparezcan en el DOM
        let ctx: gsap.Context | null = null
        let attempts = 0
        const maxAttempts = 20 // 4 segundos total (20 * 200ms)

        const checkAndInit = setInterval(() => {
            const allElements = [
                "what-we-do-section",
                "projects-section",
                "process-section",
                "techstack-section",
                "testimonials-section"
            ].every(id => !!document.getElementById(id))

            attempts++

            if (allElements || attempts >= maxAttempts) {
                clearInterval(checkAndInit)
                ctx = initTriggers()
            }
        }, 200)

        return () => {
            clearInterval(checkAndInit)
            ctx?.revert()
        }
    }, [mounted])

    return (
        <div ref={containerRef} className="relative w-full">
            <div
                ref={bgRef}
                className="fixed inset-0 pointer-events-none transform-gpu z-0 opacity-0"
                style={isDark ? BG_STYLE_DARK : BG_STYLE_LIGHT}
            >
                <AnimatedGradient
                    color1={isDark ? "#ff5500" : "#4968A9"}
                    color2={isDark ? "#8b1a1a" : "#ffffff"}
                    color3={isDark ? "#2a5c8a" : "#6b8cba"}
                    color4={isDark ? "#0a0a0a" : "#F0F4F8"}
                />
                <div className="absolute inset-0" style={isDark ? OVERLAY_DARK : OVERLAY_LIGHT} />
            </div>

            <div className="relative z-10" style={CONTENT_Z}>
                {children}
            </div>
        </div>
    )
}
