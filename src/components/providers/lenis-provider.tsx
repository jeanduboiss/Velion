"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

// Registro centralizado de plugins GSAP — no duplicar en componentes hijos.
gsap.registerPlugin(ScrollTrigger, SplitText)

declare global {
    interface Window {
        __lenis?: Lenis
    }
}

/** Proveedor de scroll suave (Lenis) sincronizado con GSAP ScrollTrigger.
 *  Se desactiva en /auth/ y en dispositivos moviles (< 768px). */
export function LenisProvider({ children }: { children: React.ReactNode }) {
    const lenisRef = useRef<Lenis | null>(null)
    const pathname = usePathname()
    const skipLenis = pathname?.includes('/auth') || pathname?.includes('/dashboard')

    useEffect(() => {
        if (skipLenis) {
            // Kill all ScrollTrigger instances and listeners — they're useless in dashboard
            ScrollTrigger.getAll().forEach(t => t.kill())
            ScrollTrigger.clearScrollMemory?.()
            return
        }

        // Desactivar Lenis en movil — scroll nativo es mas eficiente en tactil
        const isMobile = window.matchMedia("(max-width: 767px)").matches
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (isMobile || reduced) {
            // Solo refrescar ScrollTrigger para que funcione con scroll nativo
            ScrollTrigger.refresh()
            return
        }

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 0.8,
            touchMultiplier: 1.5,
            infinite: false,
        })

        lenisRef.current = lenis
        // Expose globally so portals (modals, dialogs) can pause/resume smooth scroll
        window.__lenis = lenis

        // Cache the rect object to avoid GC pressure on every scroll frame
        const cachedRect = { top: 0, left: 0, width: 0, height: 0 }
        const updateRect = () => {
            cachedRect.width = window.innerWidth
            cachedRect.height = window.innerHeight
        }
        updateRect()

        ScrollTrigger.scrollerProxy(document.documentElement, {
            scrollTop: () => lenis.scroll,
            getBoundingClientRect: () => cachedRect,
        })

        // Sincronizar Lenis con el ticker de GSAP evita bugs de scroll al entrar/salir de secciones
        // Use lagSmoothing to prevent frame drops from causing scroll jumps
        gsap.ticker.lagSmoothing(0)
        const onTicker = (time: number) => {
            lenis.raf(time * 1000)
            ScrollTrigger.update()
        }
        gsap.ticker.add(onTicker)

        let resizeTimer: ReturnType<typeof setTimeout>
        const onResize = () => {
            updateRect()
            clearTimeout(resizeTimer)
            resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 150)
        }
        window.addEventListener("resize", onResize, { passive: true })

        const refreshTimeout = window.setTimeout(() => ScrollTrigger.refresh(), 150)

        return () => {
            clearTimeout(resizeTimer)
            window.clearTimeout(refreshTimeout)
            window.removeEventListener("resize", onResize)
            gsap.ticker.remove(onTicker)
            if ("clearScrollProxy" in ScrollTrigger && typeof (ScrollTrigger as { clearScrollProxy?: () => void }).clearScrollProxy === "function") {
                (ScrollTrigger as { clearScrollProxy: () => void }).clearScrollProxy()
            }
            lenis.destroy()
            lenisRef.current = null
            delete window.__lenis
        }
    }, [skipLenis])

    return <>{children}</>
}
