"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/** Proveedor de scroll suave (Lenis) sincronizado con GSAP ScrollTrigger. Se desactiva en /auth/. */
export function LenisProvider({ children }: { children: React.ReactNode }) {
    const lenisRef = useRef<Lenis | null>(null)
    const pathname = usePathname()
    const isAuth = pathname?.includes('/auth')

    useEffect(() => {
        // No activar Lenis en rutas de auth (login, register, etc.)
        if (isAuth) return

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 0.8,
            touchMultiplier: 1.5,
            lerp: 0.08,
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

        let resizeTimer: ReturnType<typeof setTimeout>
        const onResize = () => {
            clearTimeout(resizeTimer)
            resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 150)
        }
        window.addEventListener("resize", onResize)

        const refreshTimeout = window.setTimeout(() => ScrollTrigger.refresh(), 150)

        return () => {
            clearTimeout(resizeTimer)
            window.clearTimeout(refreshTimeout)
            window.removeEventListener("resize", onResize)
            gsap.ticker.remove(onTicker)
            // clearScrollProxy existe en runtime; tipos de GSAP pueden no declararlo
            if ("clearScrollProxy" in ScrollTrigger && typeof (ScrollTrigger as { clearScrollProxy?: () => void }).clearScrollProxy === "function") {
                (ScrollTrigger as { clearScrollProxy: () => void }).clearScrollProxy()
            }
            lenis.destroy()
            lenisRef.current = null
        }
    }, [isAuth])

    return <>{children}</>
}
