"use client"

import { useEffect } from "react"
import Image from "next/image"

const GRAIN_STYLE = {
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
    backgroundRepeat: "repeat" as const,
    backgroundSize: "180px 180px",
} as const

export function ShowcaseStaticBackground() {
    useEffect(() => {
        const previousMode = document.body.getAttribute("data-background")
        document.body.setAttribute("data-background", "black")

        return () => {
            if (previousMode) {
                document.body.setAttribute("data-background", previousMode)
                return
            }

            document.body.removeAttribute("data-background")
        }
    }, [])

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="absolute inset-0 bg-[#0b0807]" />

            <Image
                src="/assets/backgrounds/velion-bg-test.png"
                alt=""
                role="presentation"
                fill
                quality={85}
                sizes="100vw"
                className="object-cover object-center opacity-[0.78] scale-[1.02]"
            />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,119,46,0.18),transparent_38%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_35%,rgba(255,85,0,0.07),transparent_32%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,6,5,0.08)_0%,rgba(10,7,6,0.18)_34%,rgba(9,6,5,0.78)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_34%,rgba(0,0,0,0.14)_70%,rgba(0,0,0,0.42)_100%)]" />

            <div className="absolute inset-0 opacity-[0.02]">
                <div className="absolute inset-0" style={GRAIN_STYLE} />
            </div>
        </div>
    )
}
