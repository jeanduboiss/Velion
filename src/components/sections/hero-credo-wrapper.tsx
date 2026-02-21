"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { CredoSection } from "./credo"

const Hero = dynamic(
    () => import("./hero").then((m) => ({ default: m.Hero })),
    { ssr: false, loading: () => <div className="min-h-[100dvh] w-full" aria-hidden /> }
)

/**
 * HeroCredoWrapper
 * Envuelve Hero + Credo con un fondo visual compartido (imagen, overlays, orbs, grain).
 * Esto permite que la estética del Hero se extienda naturalmente hasta el final del Credo.
 */
export function HeroCredoWrapper() {
    return (
        <section className="relative w-full overflow-hidden bg-transparent">
            {/* ═══ Contenido: Hero + Credo ═══ */}
            <div className="relative z-10">
                <Hero />
                <CredoSection />
            </div>

            {/* ═══ Transición inferior sutil ═══ */}
            <div
                className="absolute bottom-0 left-0 right-0 z-[2] h-[150px] pointer-events-none bg-gradient-to-t from-transparent via-transparent to-transparent opacity-0"
                aria-hidden="true"
            />
        </section>
    )
}
