"use client"

import { useTranslations } from "next-intl"
import { useRef, useEffect } from "react"
import { ProcessHero } from "./components/process-hero"
import { ProcessLab } from "./components/process-lab"
import { ProcessCTA } from "./components/process-cta"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
}

export default function ProcessPage() {
    const t = useTranslations("home.process")
    const steps = t.raw("steps") as any[]
    const containerRef = useRef<HTMLDivElement>(null)

    // Lógica de Scroll para la Atmósfera Líquida
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    // Movimientos Parallax desfasados
    const orb1Y = useSpring(useTransform(scrollYProgress, [0, 1], [-100, 300]), { stiffness: 50, damping: 20 })
    const orb2Y = useSpring(useTransform(scrollYProgress, [0, 1], [200, -300]), { stiffness: 50, damping: 20 })
    const orb3Y = useSpring(useTransform(scrollYProgress, [0, 1], [-200, 400]), { stiffness: 50, damping: 20 })

    useEffect(() => {
        window.scrollTo(0, 0)
        const timer = setTimeout(() => {
            ScrollTrigger.refresh()
        }, 1000)
        return () => clearTimeout(timer)
    }, [])

    return (
        <main ref={containerRef} className="relative w-full bg-[#000000] overflow-hidden min-h-screen">
            
            {/* ATMÓSFERA LÍQUIDA EN MOVIMIENTO (VELION SIGNATURE) */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                {/* Orbe Naranja - Pulsante y con Parallax */}
                <motion.div 
                    className="absolute top-[10%] left-[-5%] w-[800px] h-[800px] bg-[#ff5500]/[0.06] blur-[160px] rounded-full"
                    style={{ y: orb1Y }}
                    animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.4, 0.6, 0.4],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Orbe Azul Técnico - Profundidad */}
                <motion.div 
                    className="absolute top-[40%] right-[-10%] w-[700px] h-[700px] bg-[#4968a9]/[0.04] blur-[140px] rounded-full"
                    style={{ y: orb2Y }}
                    animate={{
                        scale: [1.1, 1, 1.1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Orbe de Luz Blanca - Brillo de Enfoque */}
                <motion.div 
                    className="absolute bottom-[10%] left-[20%] w-[600px] h-[600px] bg-white/[0.02] blur-[120px] rounded-full"
                    style={{ y: orb3Y }}
                    animate={{
                        x: [0, 50, 0],
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Capa de Grano Cinematográfico */}
                <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" 
                     style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} 
                />
            </div>

            <div className="relative z-10 bg-transparent">
                <ProcessHero />
                
                {/* Nueva Sección: El Laboratorio de Proceso */}
                <ProcessLab steps={steps} />

                <ProcessCTA />
            </div>
        </main>
    )
}
