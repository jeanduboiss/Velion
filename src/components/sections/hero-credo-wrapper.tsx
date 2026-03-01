"use client"

import { useRef, useLayoutEffect } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const Hero = dynamic(
    () => import("./hero").then((m) => ({ default: m.Hero })),
    { ssr: false, loading: () => <div className="min-h-[100dvh] w-full" aria-hidden /> }
)

// Importa Demos para incluirla dentro del mismo contenedor
const Demos = dynamic(
    () => import("./demos").then((m) => ({ default: m.Demos })),
    { ssr: false }
)

export function HeroCredoWrapper() {
    const containerRef = useRef<HTMLDivElement>(null)
    const overlayRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const container = containerRef.current
        const overlay = overlayRef.current
        if (!container || !overlay) return

        const ctx = gsap.context(() => {
            gsap.to(overlay, {
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: container,
                    start: "40% top",
                    end: "85% top",
                    scrub: true,
                },
            })
        }, container)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} className="relative w-full">
            {/* Imagen de fondo fija que cubre hero + demos */}
            <div className="fixed top-0 left-0 w-full h-screen pointer-events-none" style={{ zIndex: 0 }}>
                <Image
                    src="/assets/backgrounds/hero-bg.png"
                    alt=""
                    fill
                    className="object-cover"
                    priority
                    quality={90}
                />
                {/* Overlay de legibilidad */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.1) 100%)",
                    }}
                />
                {/* Overlay morph — de transparente a #050505 */}
                <div
                    ref={overlayRef}
                    className="absolute inset-0"
                    style={{ backgroundColor: "#050505", opacity: 0 }}
                />
            </div>

            {/* Contenido: Hero + Demos — ambos transparentes sobre la imagen */}
            <div className="relative" style={{ zIndex: 1 }}>
                <Hero />
                <Demos />
            </div>
        </div>
    )
}
