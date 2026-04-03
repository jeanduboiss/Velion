"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { useTheme } from "next-themes"
import { usePathname } from "next/navigation"

const BG_STYLE_DARK = {
    background: "radial-gradient(circle at center, #0a0a0f 0%, #050608 50%, #020203 100%)",
} as const

const BG_STYLE_LIGHT = {
    background: "radial-gradient(circle at center, #F0F4F8 0%, #E8EDF4 50%, #E2E8F0 100%)",
} as const

const OVERLAY_STYLE_DARK = {
    background: "radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.7) 100%)",
} as const

const OVERLAY_STYLE_LIGHT = {
    background: "radial-gradient(circle at center, transparent 0%, rgba(240,244,248,0.4) 50%, rgba(240,244,248,0.7) 100%)",
} as const

const GRAIN_STYLE = {
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
    backgroundRepeat: "repeat" as const,
    backgroundSize: "180px 180px",
} as const

export function GlobalBackground() {
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    const pathname = usePathname()
    useEffect(() => setMounted(true), [])

    // Default to dark until mounted to avoid flash
    const isDark = !mounted || resolvedTheme === "dark"
    // Skip grain + image on dashboard — feTurbulence SVG is extremely GPU-costly
    const isDashboard = pathname?.includes('/dashboard')

    return (
        <div
            className={`fixed inset-0 z-[-1] pointer-events-none overflow-hidden ${isDark ? "bg-[#050608]" : "bg-[#F0F4F8]"}`}
            style={{ ...(isDark ? BG_STYLE_DARK : BG_STYLE_LIGHT), contain: 'paint' }}
        >
            {!isDashboard && (
                <>
                    {/* Fondo base: Imagen sutil */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/assets/images/Fondo.jpg"
                            alt=""
                            role="presentation"
                            fill
                            className={`object-cover object-center scale-x-[-1] ${isDark ? "opacity-30 grayscale" : "opacity-[0.04]"}`}
                            priority
                            quality={75}
                            sizes="100vw"
                        />
                        <div
                            className="absolute inset-0 z-0 pointer-events-none"
                            style={isDark ? OVERLAY_STYLE_DARK : OVERLAY_STYLE_LIGHT}
                            aria-hidden="true"
                        />
                    </div>

                    {/* Film grain — skipped on dashboard (feTurbulence SVG causes hover lag) */}
                    <div className={`absolute inset-0 z-[1] pointer-events-none ${isDark ? "opacity-[0.03]" : "opacity-[0.015]"}`}>
                        <div className="absolute inset-0" style={GRAIN_STYLE} />
                    </div>
                </>
            )}

            {/* Overlay degrade */}
            <div className={`absolute inset-0 z-[2] bg-gradient-to-b ${isDark ? "from-transparent via-[#050608]/20 to-[#050608]/40" : "from-transparent via-[#F0F4F8]/20 to-[#F0F4F8]/40"}`} />
        </div>
    )
}
