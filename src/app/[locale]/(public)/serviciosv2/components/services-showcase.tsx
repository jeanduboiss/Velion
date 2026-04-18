"use client"

import { useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
}

// ──────────────────────────────────────────────────────
// TYPES
// ──────────────────────────────────────────────────────

interface Service {
    number: string
    name: string
    tagline: string
    description: string
    tags: string[]
}

// ──────────────────────────────────────────────────────
// VISUALS
// ──────────────────────────────────────────────────────

function SoftwareVisual() {
    return (
        <div className="w-full h-full bg-[#111111] border border-[#333333] flex flex-col p-8 gap-6">
            <div className="flex justify-between items-center border-b border-[#333333] pb-4">
                <span className="font-mono text-xs text-[#a1a1aa]">System.core</span>
                <span className="w-2 h-2 rounded-full bg-[#c2210f]" />
            </div>
            <div className="flex-1 flex flex-col gap-4">
                {[45, 72, 58, 81, 64].map((width, i) => (
                    <motion.div 
                        key={i} 
                        className="h-[2px] bg-[#333333] origin-left"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: i * 0.1, duration: 0.8 }}
                        style={{ width: `${width}%` }}
                    />
                ))}
            </div>
        </div>
    )
}

function SaaSVisual() {
    return (
        <div className="w-full h-full bg-[#111111] border border-[#333333] flex flex-col p-8 gap-6">
            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border border-[#333333] bg-black">
                    <span className="block font-mono text-xs text-[#a1a1aa] mb-2">Metrics</span>
                    <span className="font-title text-2xl text-white">99.9%</span>
                </div>
                <div className="p-4 border border-[#333333] bg-black">
                    <span className="block font-mono text-xs text-[#a1a1aa] mb-2">Active</span>
                    <span className="font-title text-2xl text-white">12.4K</span>
                </div>
            </div>
            <div className="flex-1 border border-[#333333] bg-black flex items-end gap-2 p-4">
                {[40, 70, 50, 90, 60].map((h, i) => (
                    <motion.div 
                        key={i}
                        className="flex-1 bg-[#333333]"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: i * 0.1, duration: 0.8 }}
                    />
                ))}
            </div>
        </div>
    )
}

function MobileVisual() {
    return (
        <div className="w-full h-full bg-[#111111] border border-[#333333] flex items-center justify-center p-8">
            <div className="w-[200px] h-[400px] border-2 border-[#333333] rounded-[2rem] p-4 flex flex-col gap-4">
                <div className="w-16 h-4 border border-[#333333] rounded-full mx-auto" />
                <div className="h-24 bg-[#221d25] border border-[#333333] rounded-xl mt-4" />
                <div className="flex-1 bg-[#221d25] border border-[#333333] rounded-xl" />
            </div>
        </div>
    )
}

function AutomationVisual() {
    return (
        <div className="w-full h-full bg-[#111111] border border-[#333333] flex items-center justify-center p-8 relative">
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-[2px] bg-[#333333]" />
                <div className="h-full w-[2px] bg-[#333333]" />
            </div>
            <div className="grid grid-cols-2 gap-16 relative z-10">
                {[1, 2, 3, 4].map((i) => (
                    <motion.div 
                        key={i}
                        className="w-16 h-16 bg-black border border-[#c2210f] flex items-center justify-center"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    >
                        <div className="w-4 h-4 bg-[#c2210f]" />
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

function BrandVisual() {
    return (
        <div className="w-full h-full bg-[#111111] border border-[#333333] flex flex-col items-center justify-center p-8 gap-8">
            <span className="font-title text-[8rem] leading-none text-[#ffffff]">V</span>
            <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#000000] border border-[#333333]" />
                <div className="w-12 h-12 bg-[#c2210f]" />
                <div className="w-12 h-12 bg-[#e87121]" />
                <div className="w-12 h-12 bg-[#ffffff]" />
            </div>
        </div>
    )
}

function ServiceVisual({ index }: { index: number }) {
    const visuals = [
        <SoftwareVisual key="software" />,
        <SaaSVisual key="saas" />,
        <MobileVisual key="mobile" />,
        <AutomationVisual key="automation" />,
        <BrandVisual key="brand" />,
    ]
    return visuals[index] ?? null
}

// ──────────────────────────────────────────────────────
// COMPONENTE PRINCIPAL
// ──────────────────────────────────────────────────────

export function ServicesShowcase() {
    const t = useTranslations("servicios.showcase")
    const services = t.raw("services") as Service[]

    const containerRef = useRef<HTMLDivElement>(null)
    const desktopRef = useRef<HTMLDivElement>(null)
    const progressBarRef = useRef<HTMLDivElement>(null)
    const prevIdxRef = useRef(0)

    const [{ index: activeIndex, dir }, setState] = useState({ index: 0, dir: 1 })

    useGSAP(() => {
        const el = desktopRef.current
        if (!el) return

        const n = services.length
        const totalH = (n - 1) * window.innerHeight

        ScrollTrigger.create({
            trigger: el,
            start: "top top",
            end: `+=${totalH}`,
            pin: true,
            pinSpacing: true,
            onUpdate(self) {
                // Actualizamos la barra de progreso directamente con GSAP
                if (progressBarRef.current) {
                    gsap.set(progressBarRef.current, { scaleX: self.progress })
                }
                
                // Solo actualizamos React si el índice cambia
                const raw = Math.floor(self.progress * n)
                const idx = Math.min(raw, n - 1)
                
                if (idx !== prevIdxRef.current) {
                    const newDir = idx > prevIdxRef.current ? 1 : -1
                    prevIdxRef.current = idx
                    setState({ index: idx, dir: newDir })
                }
            },
        })

        // Refresh para asegurar cálculos correctos
        setTimeout(() => ScrollTrigger.refresh(), 100)
    }, { scope: containerRef, dependencies: [services.length] })

    const service = services[activeIndex]

    return (
        <section ref={containerRef} className="relative">
            {/* ─── MÓVIL: cards apiladas ─── */}
            <div className="md:hidden w-full py-16">
                <div className="px-6 mb-12">
                    <span className="font-mono text-xs tracking-widest uppercase text-[#c2210f]">
                        {t("label")}
                    </span>
                </div>
                {services.map((svc, i) => (
                    <motion.div key={i}
                        className="px-6 py-12 border-t border-[#333333]"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.5, ease: "easeOut" }}>

                        <div className="flex items-center gap-4 mb-6">
                            <span className="font-mono text-[#c2210f] text-sm">{svc.number}</span>
                        </div>
                        <h3 className="font-title text-4xl text-white mb-4 leading-tight tracking-tight">
                            {svc.name}
                        </h3>
                        <p className="font-mono text-xs tracking-widest uppercase text-[#e87121] mb-6">
                            {svc.tagline}
                        </p>
                        <p className="text-[#a1a1aa] leading-relaxed mb-8">{svc.description}</p>
                        <div className="flex flex-wrap gap-2">
                            {svc.tags.map(tag => (
                                <span key={tag}
                                    className="px-3 py-1 text-xs font-mono text-[#a1a1aa] border border-[#333333]">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* ─── DESKTOP: sticky pin con GSAP ─── */}
            <div
                ref={desktopRef}
                className="hidden md:flex h-screen w-full overflow-hidden relative"
            >
                {/* Barra de progreso superior */}
                <div
                    ref={progressBarRef}
                    className="absolute top-0 left-0 w-full h-[2px] bg-[#c2210f] origin-left z-20"
                    style={{ transform: "scaleX(0)" }}
                />

                {/* CONTENIDO PRINCIPAL */}
                <div className="relative z-10 flex w-full h-full">

                    {/* ── PANEL IZQUIERDO: info del servicio ── */}
                    <div className="flex flex-col justify-center w-1/2 px-16 lg:px-24 py-12 relative border-r border-[#333333]">

                        {/* Top: label + counter */}
                        <div className="absolute top-12 left-16 right-16 flex items-center justify-between">
                            <span className="font-mono text-xs tracking-widest uppercase text-[#a1a1aa]">
                                {t("label")}
                            </span>
                            <span className="font-mono text-xs text-[#a1a1aa]">
                                {service.number} / {String(services.length).padStart(2, "0")}
                            </span>
                        </div>

                        {/* Centro: contenido del servicio */}
                        <AnimatePresence mode="wait">
                            <motion.div key={`content-${activeIndex}`}
                                initial={{ opacity: 0, y: dir * 40 }}
                                animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }}
                                exit={{ opacity: 0, y: dir * -40, transition: { duration: 0.3 } }}
                                className="flex flex-col gap-6">

                                <span className="font-mono text-[#c2210f] text-lg">{service.number}</span>

                                <h2 className="font-title text-[clamp(3rem,5vw,5rem)] text-white leading-[0.9] tracking-[-0.04em]">
                                    {service.name}
                                </h2>

                                <p className="font-mono text-xs tracking-widest uppercase text-[#e87121]">
                                    {service.tagline}
                                </p>

                                <p className="text-[#a1a1aa] text-lg leading-relaxed max-w-md font-sans">
                                    {service.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-4">
                                    {service.tags.map((tag, i) => (
                                        <span key={`${activeIndex}-${tag}`}
                                            className="px-4 py-2 text-xs font-mono text-[#a1a1aa] border border-[#333333]">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Bottom: indicador */}
                        <div className="absolute bottom-12 left-16 flex gap-2">
                            {services.map((_, i) => (
                                <div key={i}
                                    className={cn("h-[2px] transition-all duration-300", i === activeIndex ? "w-8 bg-[#c2210f]" : "w-4 bg-[#333333]")}
                                />
                            ))}
                        </div>
                    </div>

                    {/* ── PANEL DERECHO: visual abstracto ── */}
                    <div className="flex items-center justify-center w-1/2 py-12 px-12 lg:px-24">
                        <div className="w-full h-full max-w-xl aspect-square">
                            <AnimatePresence mode="wait">
                                <motion.div key={`visual-${activeIndex}`}
                                    initial={{ opacity: 0, filter: "blur(10px)" }}
                                    animate={{ opacity: 1, filter: "blur(0px)", transition: { duration: 0.6 } }}
                                    exit={{ opacity: 0, filter: "blur(10px)", transition: { duration: 0.4 } }}
                                    className="w-full h-full">
                                    <ServiceVisual index={activeIndex} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
