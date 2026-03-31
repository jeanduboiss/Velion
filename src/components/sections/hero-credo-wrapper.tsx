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

        const ctx = gsap.context(() => {
            // Orquestación del flujo de fondo
            
            // 1. SERVICIOS -> NEGRO
            const whatWeDoEl = document.getElementById("what-we-do-section")
            if (whatWeDoEl) {
                ScrollTrigger.create({
                    trigger: whatWeDoEl,
                    start: "top 80%", 
                    onEnter: () => fadeTo(0, 1.2),
                    onLeaveBack: () => fadeTo(1, 1.2),
                })
            }

            // 2. PROYECTOS -> MANTENER NEGRO (ID: projects-section)
            const projectsEl = document.getElementById("projects-section")
            if (projectsEl) {
                ScrollTrigger.create({
                    trigger: projectsEl,
                    start: "top 80%",
                    onEnter: () => fadeTo(0, 0.5),
                    onLeaveBack: () => fadeTo(0, 0.5),
                })
            }

            // 3. PROCESO -> VUELVE ANIMACIÓN
            const processEl = document.getElementById("process-section")
            if (processEl) {
                ScrollTrigger.create({
                    trigger: processEl,
                    start: "top 80%",
                    onEnter: () => fadeTo(1, 1.5),
                    onLeaveBack: () => fadeTo(0, 1.2),
                })
            }

            // 4. HERRAMIENTAS -> MANTENER ANIMACIÓN
            const techstackEl = document.getElementById("techstack-section")
            if (techstackEl) {
                ScrollTrigger.create({
                    trigger: techstackEl,
                    start: "top 80%",
                    onEnter: () => fadeTo(1, 0.5),
                    onLeaveBack: () => fadeTo(1, 0.5),
                })
            }

            // 5. TESTIMONIOS -> CIERRE A NEGRO FINAL
            const testimonialsEl = document.getElementById("testimonials-section")
            if (testimonialsEl) {
                ScrollTrigger.create({
                    trigger: testimonialsEl,
                    start: "top 80%",
                    onEnter: () => fadeTo(0, 1.5),
                    onLeaveBack: () => fadeTo(1, 1.2),
                })
            }
        }, container)

        const refreshId = setInterval(() => ScrollTrigger.refresh(), 2000)
        return () => {
            ctx.revert()
            clearInterval(refreshId)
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
