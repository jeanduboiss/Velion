"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useTheme } from "next-themes"

const BG_STYLE_DARK = {
    zIndex: 0,
    background: "linear-gradient(180deg, #1c0b04 0%, #0b0908 52%, #000000 100%)",
} as const

const BG_STYLE_LIGHT = {
    zIndex: 0,
    background: "linear-gradient(180deg, #f4eee8 0%, #ece3dc 52%, #e4ddd7 100%)",
} as const

const OVERLAY_DARK = {
    background: "linear-gradient(180deg, rgba(5,5,5,0.08) 0%, rgba(12,12,12,0.38) 55%, rgba(0,0,0,0.78) 100%)",
} as const

const OVERLAY_LIGHT = {
    background: "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(244,239,234,0.24) 55%, rgba(228,221,215,0.56) 100%)",
} as const

const CONTENT_Z = { zIndex: 1 } as const

interface HeroCredoWrapperProps {
    children: React.ReactNode
}

export function HeroCredoWrapper({ children }: HeroCredoWrapperProps) {
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    const isDark = !mounted || resolvedTheme === "dark"

    return (
        <div className="relative w-full">
            <div
                className="fixed inset-0 pointer-events-none transform-gpu z-0"
                style={isDark ? BG_STYLE_DARK : BG_STYLE_LIGHT}
            >
                <Image
                    src="/assets/backgrounds/velion-bg-test.png"
                    alt=""
                    role="presentation"
                    fill
                    className={`object-cover object-center ${isDark ? "opacity-[0.92]" : "opacity-[0.72]"}`}
                    priority
                    quality={85}
                    sizes="100vw"
                />
                <div
                    className={`absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,140,64,0.32),transparent_40%)] ${isDark ? "opacity-100" : "opacity-60"}`}
                    aria-hidden="true"
                />
                <div className="absolute inset-0" style={isDark ? OVERLAY_DARK : OVERLAY_LIGHT} />
            </div>

            <div className="relative z-10" style={CONTENT_Z}>
                {children}
            </div>
        </div>
    )
}
