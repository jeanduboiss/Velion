"use client"

import React, { useEffect, useRef } from "react"
import { Gradient } from "@/components/ui/stripe-shader"

interface GradientType {
    initGradient: (canvas: HTMLCanvasElement | string) => void
    pause?: () => void
    play?: () => void
    disconnect?: () => void
    isIntersecting?: boolean
}

interface AnimatedGradientProps {
    color1?: string
    color2?: string
    color3?: string
    color4?: string
}

export function AnimatedGradient({
    color1 = "#a960ee",
    color2 = "#ff333d",
    color3 = "#90e0ff",
    color4 = "#ffcb57",
}: AnimatedGradientProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        // Verificar soporte WebGL antes de inicializar la GPU
        const gl = canvas.getContext("webgl") ?? canvas.getContext("experimental-webgl")
        if (!gl) return

        let gradient: GradientType | null = null
        let observer: IntersectionObserver | null = null

        try {
            gradient = new (Gradient as unknown as { new(): GradientType })()
            gradient.initGradient(canvas)

            observer = new IntersectionObserver(
                ([entry]) => {
                    if (!gradient) return
                    gradient.isIntersecting = entry.isIntersecting
                    if (entry.isIntersecting) {
                        gradient.play?.()
                    } else {
                        gradient.pause?.()
                    }
                },
                { threshold: 0 }
            )
            observer.observe(canvas)
        } catch {
            // WebGL no disponible — el canvas queda transparente sin romper la UI
            return
        }

        return () => {
            observer?.disconnect()
            gradient?.pause?.()
            gradient?.disconnect?.()
        }
    }, [color1, color2, color3, color4])

    return (
        <canvas
            ref={canvasRef}
            style={
                {
                    "--gradient-color-1": color1,
                    "--gradient-color-2": color2,
                    "--gradient-color-3": color3,
                    "--gradient-color-4": color4,
                } as React.CSSProperties
            }
            className="absolute inset-0 z-0 h-full w-full rounded-[inherit]"
        />
    )
}
