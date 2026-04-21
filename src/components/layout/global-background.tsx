"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { useTheme } from "next-themes"

const BG_STYLE_DARK = {
    background: "linear-gradient(180deg, #170903 0%, #090909 48%, #000000 100%)",
} as const

const BG_STYLE_LIGHT = {
    background: "linear-gradient(180deg, #f3ede7 0%, #ebe3dc 48%, #e4ddd7 100%)",
} as const

const OVERLAY_STYLE_DARK = {
    background: "linear-gradient(180deg, rgba(10,10,10,0.1) 0%, rgba(10,10,10,0.38) 52%, rgba(0,0,0,0.78) 100%)",
} as const

const OVERLAY_STYLE_LIGHT = {
    background: "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(244,239,234,0.26) 55%, rgba(228,221,215,0.58) 100%)",
} as const

const GRAIN_STYLE = {
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
    backgroundRepeat: "repeat" as const,
    backgroundSize: "180px 180px",
} as const

export function GlobalBackground() {
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    const [isBlackMode, setIsBlackMode] = useState(false)

    useEffect(() => {
        setMounted(true)

        // Monitor body attribute for background mode
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === "attributes" && mutation.attributeName === "data-background") {
                    const mode = document.body.getAttribute("data-background")
                    setIsBlackMode(mode === "black")
                }
            })
        })

        observer.observe(document.body, { attributes: true })
        
        // Initial check
        const initialMode = document.body.getAttribute("data-background")
        setIsBlackMode(initialMode === "black")

        return () => observer.disconnect()
    }, [])

    // Default to dark until mounted to avoid flash
    const isDark = !mounted || resolvedTheme === "dark"

    return (
        <div
            className={`fixed inset-0 z-[-1] pointer-events-none overflow-hidden transition-colors duration-700 ${isDark ? "bg-[#050608]" : "bg-[#F0F4F8]"} ${isBlackMode ? "!bg-black" : ""}`}
            style={isDark ? BG_STYLE_DARK : BG_STYLE_LIGHT}
        >
            {!isBlackMode && (
                <>
                    {/* Fondo base: Imagen sutil */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/assets/backgrounds/velion-bg-test.png"
                            alt=""
                            role="presentation"
                            fill
                            className={`object-cover object-center ${isDark ? "opacity-[0.88]" : "opacity-[0.7]"}`}
                            priority
                            quality={75}
                            sizes="100vw"
                        />
                        <div
                            className={`absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,140,64,0.28),transparent_42%)] ${isDark ? "opacity-100" : "opacity-60"}`}
                            aria-hidden="true"
                        />
                        <div
                            className="absolute inset-0 z-0 pointer-events-none"
                            style={isDark ? OVERLAY_STYLE_DARK : OVERLAY_STYLE_LIGHT}
                            aria-hidden="true"
                        />
                    </div>

                    {/* Film grain */}
                    <div className={`absolute inset-0 z-[1] pointer-events-none transition-opacity duration-700 ${isDark ? "opacity-[0.03]" : "opacity-[0.015]"}`}>
                        <div className="absolute inset-0" style={GRAIN_STYLE} />
                    </div>

                    {/* Overlay degrade */}
                    <div className={`absolute inset-0 z-[2] bg-gradient-to-b transition-opacity duration-700 opacity-100 ${isDark ? "from-transparent via-[#050608]/20 to-[#050608]/40" : "from-transparent via-[#F0F4F8]/20 to-[#F0F4F8]/40"}`} />
                </>
            )}
        </div>
    )
}
