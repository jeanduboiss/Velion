"use client"

import Image from "next/image"

const BG_STYLE = {
    background: "radial-gradient(circle at center, #0a0a0f 0%, #050608 50%, #020203 100%)",
} as const

const OVERLAY_STYLE = {
    background: "radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.7) 100%)",
} as const

const GRAIN_STYLE = {
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
    backgroundRepeat: "repeat" as const,
    backgroundSize: "180px 180px",
} as const

export function GlobalBackground() {
    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none bg-[#050608] overflow-hidden" style={BG_STYLE} suppressHydrationWarning>
            {/* Fondo base: Imagen sutil */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/assets/images/Fondo.jpg"
                    alt=""
                    role="presentation"
                    fill
                    className="object-cover object-center opacity-30 grayscale scale-x-[-1]"
                    priority
                    quality={75}
                    sizes="100vw"
                />
                {/* Overlay radial suave para profundidad */}
                <div
                    className="absolute inset-0 z-0 pointer-events-none"
                    style={OVERLAY_STYLE}
                    aria-hidden="true"
                />
            </div>

            {/* Film grain */}
            <div className="absolute inset-0 z-[1] pointer-events-none opacity-[0.03]">
                <div className="absolute inset-0" style={GRAIN_STYLE} />
            </div>

            {/* Overlay degrade */}
            <div className="absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-[#050608]/20 to-[#050608]/40" />
        </div>
    )
}
