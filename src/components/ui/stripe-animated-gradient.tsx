"use client"

import React, { useEffect, useRef } from "react"

import { Gradient } from "@/components/ui/stripe-shader"

interface GradientType {
  initGradient: (canvas: HTMLCanvasElement | string) => void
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

    const gradient = new (Gradient as unknown as { new (): GradientType })() as GradientType & {
      pause?: () => void
      play?: () => void
      disconnect?: () => void
      isIntersecting?: boolean
    }
    gradient.initGradient(canvas)

    // On mobile, keep gradient always running to avoid black frames
    // from rapid IntersectionObserver toggling during scroll
    const isMobile = window.matchMedia("(max-width: 767px)").matches

    let observer: IntersectionObserver | null = null
    if (!isMobile) {
      // Desktop: pause WebGL when canvas is not visible for performance
      observer = new IntersectionObserver(
        ([entry]) => {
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
    }

    return () => {
      observer?.disconnect()
      gradient.pause?.()
      gradient.disconnect?.()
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
