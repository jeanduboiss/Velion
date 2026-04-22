"use client"

import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const OVERLAY_DARK = {
    background: "linear-gradient(180deg, rgba(5,5,5,0.08) 0%, rgba(10,7,6,0.18) 34%, rgba(9,6,5,0.78) 100%)",
} as const

const GRAIN_STYLE = {
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
    backgroundRepeat: "repeat" as const,
    backgroundSize: "180px 180px",
} as const

interface ServicesPageWrapperProps {
    children: React.ReactNode
}

export function ServicesPageWrapper({ children }: ServicesPageWrapperProps) {
    const bgRef = useRef<HTMLDivElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        document.body.setAttribute("data-background", "black")
        return () => { document.body.removeAttribute("data-background") }
    }, [])

    // Freeze GSAP pins while the navbar menu is open so pinned sections stay
    // in place behind the backdrop. navmenu:open fires synchronously BEFORE
    // body.position becomes fixed; navmenu:close fires AFTER scrollTo restores.
    // On re-enable we snap each animation to its saved progress BEFORE enabling
    // so the scrubTween never interpolates from 0 → N (visible "fast restart").
    useEffect(() => {
        const savedProgress: number[] = []

        const onOpen = () => {
            const triggers = ScrollTrigger.getAll()
            triggers.forEach((t, i) => { savedProgress[i] = t.progress })
            triggers.forEach(t => t.disable(false))
        }

        const onClose = () => {
            requestAnimationFrame(() => {
                const triggers = ScrollTrigger.getAll()
                triggers.forEach((t, i) => {
                    if (t.animation && savedProgress[i] !== undefined) {
                        t.animation.progress(savedProgress[i], true)
                    }
                    t.enable()
                    // enable() may create a scrub tween from progress 0 → target;
                    // kill it and snap directly to the saved position.
                    if (t.animation && savedProgress[i] !== undefined) {
                        gsap.killTweensOf(t.animation)
                        t.animation.progress(savedProgress[i], true)
                    }
                })
                ScrollTrigger.update()
            })
        }

        window.addEventListener("navmenu:open", onOpen)
        window.addEventListener("navmenu:close", onClose)
        return () => {
            window.removeEventListener("navmenu:open", onOpen)
            window.removeEventListener("navmenu:close", onClose)
        }
    }, [])

    useEffect(() => {
        if (!mounted) return
        const bg = bgRef.current
        if (!bg) return

        gsap.set(bg, { opacity: 1 })

        let activeTween: gsap.core.Tween | null = null
        const fadeTo = (opacity: number, duration: number) => {
            activeTween?.kill()
            activeTween = gsap.to(bg, { opacity, duration, ease: "power2.inOut", overwrite: true })
        }

        let ctx: gsap.Context | null = null
        let attempts = 0

        const init = () => {
            const revealEl  = document.getElementById("services-reveal-section")
            const processEl = document.getElementById("services-process-section")
            const deckEl    = document.getElementById("services-process-deck-section")
            if (!revealEl || !processEl || !deckEl) return false

            ctx = gsap.context(() => {
                // Fade-out empieza al 70% de ServicesParallaxReveal — negro antes de que ServicesProcess sea visible
                ScrollTrigger.create({
                    trigger:    revealEl,
                    endTrigger: deckEl,
                    start: "bottom 88%",
                    end:   "bottom 52%",
                    onEnter:     () => fadeTo(0, 0.8),
                    onEnterBack: () => fadeTo(0, 0.8),
                    onLeave:     () => fadeTo(1, 1.2),
                    onLeaveBack: () => fadeTo(1, 1.2),
                })
            }, containerRef.current ?? undefined)

            ScrollTrigger.refresh()
            return true
        }

        const interval = setInterval(() => {
            attempts++
            if (init() || attempts >= 20) clearInterval(interval)
        }, 200)

        return () => {
            clearInterval(interval)
            ctx?.revert()
        }
    }, [mounted])

    return (
        <div ref={containerRef} className="relative w-full">
            <div
                ref={bgRef}
                className="fixed inset-0 pointer-events-none transform-gpu z-0"
            >
                <div className="absolute inset-0 bg-[#0b0807]" />
                <Image
                    src="/assets/backgrounds/velion-bg-test.png"
                    alt=""
                    role="presentation"
                    fill
                    className="object-cover object-center opacity-[0.78] scale-[1.02]"
                    priority
                    quality={85}
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,119,46,0.18),transparent_38%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_35%,rgba(255,85,0,0.07),transparent_32%)]" />
                <div className="absolute inset-0" style={OVERLAY_DARK} />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_34%,rgba(0,0,0,0.14)_70%,rgba(0,0,0,0.42)_100%)]" />
                <div className="absolute inset-0 opacity-[0.02]" style={GRAIN_STYLE} />
            </div>

            <div className="relative z-10">
                {children}
            </div>
        </div>
    )
}
