"use client"

import Image from "next/image"

export function GlobalBackground() {
    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none bg-[#050608] overflow-hidden">
            {/* ═══ Fondo base: Imagen sutil ═══ */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/assets/images/Fondo.png"
                    alt=""
                    role="presentation"
                    fill
                    className="object-cover object-center opacity-30 grayscale scale-x-[-1]"
                    priority
                    quality={85}
                    sizes="100vw"
                />
                {/* Overlay radial suave para profundidad */}
                <div
                    className="absolute inset-0 z-0 pointer-events-none"
                    style={{
                        background: "radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.7) 100%)",
                    }}
                    aria-hidden="true"
                />
            </div>

            {/* ═══ Film grain (Textura cinematográfica) ═══ */}
            <div className="absolute inset-0 z-[1] pointer-events-none opacity-[0.03]">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "repeat",
                        backgroundSize: "180px 180px",
                    }}
                />
            </div>

            {/* Overlay degrade extra para asegurar legibilidad en el scroll */}
            <div className="absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-[#050608]/20 to-[#050608]/40" />
        </div>
    )
}
