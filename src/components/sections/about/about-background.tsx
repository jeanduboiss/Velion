"use client"

import { useTheme } from "next-themes"
import { useState, useEffect } from "react"
import { AnimatedGradient } from "@/components/ui/stripe-animated-gradient"

const OVERLAY_DARK = {
    background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.2) 100%)",
} as const

const OVERLAY_LIGHT = {
    background: "linear-gradient(to top, rgba(240,244,248,0.8) 0%, rgba(240,244,248,0.4) 40%, transparent 100%)",
} as const

export function AboutBackground() {
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    const isDark = !mounted || resolvedTheme === "dark"

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <AnimatedGradient
                color1={isDark ? "#ff5500" : "#4968A9"}
                color2={isDark ? "#8b1a1a" : "#ffffff"}
                color3={isDark ? "#2a5c8a" : "#6b8cba"}
                color4={isDark ? "#0a0a0a" : "#F0F4F8"}
            />
            {/* Overlay for better text readability */}
            <div className="absolute inset-0" style={isDark ? OVERLAY_DARK : OVERLAY_LIGHT} />
            
            {/* Subtle glow for depth */}
            <div className={`absolute inset-0 bg-gradient-to-b ${isDark ? "from-transparent to-[#050505]" : "from-transparent to-[#F0F4F8]"} opacity-60`} />
        </div>
    )
}
