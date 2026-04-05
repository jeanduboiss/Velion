"use client"

import { useTheme } from "next-themes"
import { useState, useEffect } from "react"
import { AnimatedGradient } from "@/components/ui/stripe-animated-gradient"

const BG_DARK = {
    background: "radial-gradient(ellipse 80% 60% at 50% 30%, #3a1a0a 0%, #1a0a04 40%, #000000 100%)",
} as const

const BG_LIGHT = {
    background: "radial-gradient(ellipse 80% 60% at 50% 30%, #3d5a8a 0%, #5b7fad 40%, #F0F4F8 100%)",
} as const

const OVERLAY_DARK = {
    background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.2) 100%)",
} as const

const OVERLAY_LIGHT = {
    background: "linear-gradient(to top, rgba(240,244,248,0.7) 0%, rgba(240,244,248,0.3) 40%, transparent 100%)",
} as const

export function ServicesAnimatedBg() {
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    const isDark = !mounted || resolvedTheme === "dark"

    return (
        <div
            className="fixed inset-0 pointer-events-none transform-gpu"
            style={{ zIndex: 0, ...(isDark ? BG_DARK : BG_LIGHT) }}
        >
            <AnimatedGradient
                color1={isDark ? "#ff5500" : "#4968A9"}
                color2={isDark ? "#8b1a1a" : "#ffffff"}
                color3={isDark ? "#2a5c8a" : "#6b8cba"}
                color4={isDark ? "#0a0a0a" : "#F0F4F8"}
            />
            <div className="absolute inset-0" style={isDark ? OVERLAY_DARK : OVERLAY_LIGHT} />
        </div>
    )
}
