"use client"

import { useEffect, useRef } from "react"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function LenisProvider({ children }: { children: React.ReactNode }) {
    const lenisRef = useRef<Lenis | null>(null)

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
        })

        lenisRef.current = lenis

        ScrollTrigger.scrollerProxy(document.documentElement, {
            scrollTop: () => lenis.scroll,
            getBoundingClientRect: () => ({
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight,
            }),
        })

        // Sincronizar Lenis con el ticker de GSAP evita bugs de scroll al entrar/salir de secciones
        const onTicker = (time: number) => {
            lenis.raf(time * 1000)
            ScrollTrigger.update()
        }
        gsap.ticker.add(onTicker)

        const onResize = () => ScrollTrigger.refresh()
        window.addEventListener("resize", onResize)

        const refreshTimeout = window.setTimeout(() => ScrollTrigger.refresh(), 150)

        return () => {
            window.clearTimeout(refreshTimeout)
            window.removeEventListener("resize", onResize)
            gsap.ticker.remove(onTicker)
            ScrollTrigger.clearScrollProxy()
            lenis.destroy()
        }
    }, [])

    return <>{children}</>
}
