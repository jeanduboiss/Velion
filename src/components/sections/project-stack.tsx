"use client"

import { useState, useRef, useEffect, useMemo } from "react"
import { motion, useMotionValue, useSpring, useTransform, PanInfo, animate, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"
import { ArrowUpRight } from "lucide-react"

/* ─────────────────────────── Data ─────────────────────────── */

interface ProjectItem {
    id: string
    title: string
    category: string
    year: string
    logo: string
    logoBg: string
    logoSize: string
    color: string
    description: string
}

const PROJECTS: ProjectItem[] = [
    {
        id: "victoria-highlanders",
        title: "Highlanders",
        category: "SPORTS PLATFORM",
        year: "2024",
        logo: "/projects/victoria-logo.png",
        logoBg: "#0d0d0d",
        logoSize: "w-32",
        color: "#ff5500",
        description: "Identidad digital completa para club deportivo escocés.",
    },
    {
        id: "sweet-franny",
        title: "Sweet Franny",
        category: "E-COMMERCE",
        year: "2024",
        logo: "/projects/sweetfranny-logo.webp",
        logoBg: "#fdf8f5",
        logoSize: "w-40",
        color: "#ff5500",
        description: "Experiencia de compra optimizada para pastelería artesanal.",
    },
    {
        id: "jabg-portfolio",
        title: "JABG Portfolio",
        category: "PORTFOLIO",
        year: "2023",
        logo: "/projects/jabg-logo.svg",
        logoBg: "#111111",
        color: "#ff5500",
        logoSize: "w-24",
        description: "Portfolio personal con animaciones cinematográficas de alto impacto.",
    },
    {
        id: "velion-internal",
        title: "Velion V1",
        category: "AGENCY TOOLKIT",
        year: "2026",
        logo: "/assets/logos/Velion-03.svg",
        logoBg: "#050505",
        color: "#ff5500",
        logoSize: "w-28",
        description: "Nuestro propio ecosistema de diseño y desarrollo de alto rendimiento.",
    },
]

const STEP = 600 // Distancia entre cartas en el abanico

/* ─────────────────────────── Components ─────────────────────────── */

function DeviceMockups({ project, active }: { project: ProjectItem; active: boolean }) {
    const desktopImg = project.id === "victoria-highlanders" ? "/projects/victoria-desktop.webp" : 
                       project.id === "sweet-franny" ? "/projects/sweetfranny-desktop.webp" :
                       project.id === "jabg-portfolio" ? "/projects/jabg-desktop.webp" : "/projects/placeholder-desktop.webp";
    
    const mobileImg = project.id === "victoria-highlanders" ? "/projects/victoria-mobile.webp" : 
                      project.id === "sweet-franny" ? "/projects/sweetfranny-mobile.webp" :
                      project.id === "jabg-portfolio" ? "/projects/jabg-mobile.webp" : "/projects/placeholder-mobile.webp";

    return (
        <div className="relative w-full h-full flex items-center justify-center p-4">
            <div className="relative w-[85%] aspect-[16/10] z-10 group/mac transform-gpu">
                <div className="relative w-full h-full bg-[#0a0a0a] rounded-xl border-[8px] border-[#1a1a1a] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.8)] overflow-hidden ring-1 ring-white/5">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-4 bg-[#1a1a1a] rounded-b-xl z-20 hidden md:block" />
                    <Image
                        src={desktopImg}
                        alt={`${project.title} Desktop`}
                        fill
                        className="object-cover object-top opacity-90 group-hover/mac:scale-[1.03] transition-transform duration-1000 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/[0.02]" />
                </div>
                <div className="relative w-[106%] h-3 bg-gradient-to-b from-[#222] to-[#111] -left-[3%] rounded-b-2xl border-t border-white/10 shadow-2xl" />
            </div>

            <div className="absolute -right-4 -bottom-6 md:right-0 md:-bottom-4 w-[26%] aspect-[9/19] z-20 group/iphone transform-gpu">
                <div className="relative w-full h-full bg-[#050505] rounded-[2.2rem] border-[5px] border-[#1f1f1f] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.9)] overflow-hidden ring-1 ring-white/20">
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-3.5 bg-black rounded-full z-20 ring-1 ring-white/5" /> 
                    <Image
                        src={mobileImg}
                        alt={`${project.title} Mobile`}
                        fill
                        className="object-cover object-top opacity-95 group-hover/iphone:scale-[1.06] transition-transform duration-700 ease-out"
                    />
                </div>
                <div className="absolute -left-[6px] top-24 w-[2px] h-10 bg-[#1a1a1a] rounded-r-sm" />
                <div className="absolute -left-[6px] top-36 w-[2px] h-14 bg-[#1a1a1a] rounded-r-sm" />
                <div className="absolute -right-[6px] top-32 w-[2px] h-16 bg-[#1a1a1a] rounded-l-sm" />
            </div>
            <div className="absolute -bottom-12 w-[90%] h-16 bg-black/60 blur-[80px] rounded-full pointer-events-none" />
        </div>
    )
}

function ProjectCard({ 
    project, 
    index,
    scrollX 
}: { 
    project: ProjectItem; 
    index: number;
    scrollX: any;
}) {
    const total = PROJECTS.length

    // Lógica de posición circular para el abanico
    const position = useTransform(scrollX, (x: number) => {
        const offset = x / STEP
        const p = (index + offset) % total
        return ((p + total + total / 2) % total) - total / 2
    })

    // Transformaciones del abanico (Arco - Mayor separación)
    const xPos = useTransform(position, (p) => p * 850) 
    const rotate = useTransform(position, (p) => p * 15)
    const yPos = useTransform(position, (p) => Math.pow(Math.abs(p), 1.8) * 100)
    const scale = useTransform(position, (p) => 1 - Math.abs(p) * 0.18)
    const opacity = useTransform(position, (p) => 1 - Math.abs(p) * 0.85)
    const zIndex = useTransform(position, (p) => Math.round(100 - Math.abs(p) * 20))

    const isCentral = useTransform(position, (p) => Math.abs(p) < 0.5)
    const [active, setActive] = useState(false)
    
    useEffect(() => {
        setActive(isCentral.get())
        return isCentral.on("change", (v) => setActive(v))
    }, [isCentral])

    return (
        <motion.div
            style={{ 
                x: xPos, y: yPos, rotate, scale, opacity, zIndex, 
                transformStyle: "preserve-3d",
                position: "absolute"
            }}
            className={cn(
                "w-[300px] sm:w-[500px] lg:w-[720px] aspect-[1.8/1] flex flex-col items-center justify-center",
                active ? "z-50" : "pointer-events-none"
            )}
        >
            <div className="w-full flex-1">
                <DeviceMockups project={project} active={active} />
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: active ? 1 : 0, y: active ? 0 : 15 }}
                transition={{ duration: 0.5 }}
                className="mt-6 flex flex-col items-center text-center gap-3"
            >
                <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-[#ff5500] uppercase tracking-[0.4em]">{project.category}</span>
                    <div className="w-1 h-1 rounded-full bg-white/10" />
                    <span className="text-[9px] font-mono text-white/30 uppercase tracking-[0.4em]">{project.year}</span>
                </div>
                <h3 className="text-3xl lg:text-5xl font-title tracking-tighter text-white leading-none uppercase">
                    {project.title}
                </h3>
                <div className="mt-2 flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/5 text-white">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-medium">Study Case</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
            </motion.div>
        </motion.div>
    )
}

/* ─────────────────────────── Section ─────────────────────────── */

export function ProjectStack() {
    const t = useTranslations("Projects")
    const scrollX = useMotionValue(0)
    const [activeIndex, setActiveIndex] = useState(0)
    const snapAnim = useRef<any>(null)

    function handleDragStart() {
        if (snapAnim.current) snapAnim.current.stop()
    }

    function handleDragEnd(e: any, info: PanInfo) {
        const velocity = info.velocity.x
        const currentX = scrollX.get()
        
        // Inercia fluida: calculamos dónde aterrizará la carta según la fuerza del lanzamiento
        const glideTarget = currentX + velocity * 0.4
        const closestIndex = Math.round(-glideTarget / STEP)
        
        setActiveIndex(closestIndex)
        snapAnim.current = animate(scrollX, -closestIndex * STEP, {
            type: "spring",
            stiffness: 80, 
            damping: 25,
            mass: 1,
            velocity: velocity
        })
    }

    return (
        <section id="projects-section" className="relative w-full flex flex-col pt-24 pb-64 bg-transparent overflow-visible">
            {/* Header */}
            <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-20 mb-24 relative z-50">
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-5 h-[1px] bg-[#ff5500]" />
                    <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                        {t("eyebrow")}
                    </span>
                </div>
                <h2 className="font-title font-medium text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] tracking-[-0.04em] text-white">
                    {t("title")}{" "}
                    <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                        {t("titleAccent")}
                    </span>
                </h2>
            </div>

            {/* Arcos y Cartas */}
            <div className="relative flex-1 flex items-center justify-center perspective-[2000px] min-h-[750px] z-10">
                {/* Arco Visual Decorativo */}
                <svg className="absolute w-full h-full overflow-visible pointer-events-none opacity-[0.03]" viewBox="-500 -100 1000 300">
                    <path d="M -1500 450 Q 0 -250 1500 450" fill="none" stroke="white" strokeWidth="1" strokeDasharray="12 24" />
                </svg>

                {/* Contenedor Estático de Cartas */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {PROJECTS.map((project, i) => (
                        <ProjectCard 
                            key={project.id} 
                            project={project} 
                            index={i} 
                            scrollX={scrollX} 
                        />
                    ))}
                </div>

                {/* Capa de Arrastre Invisible (Tratamiento de gestos infinito) */}
                <motion.div
                    onPanStart={handleDragStart}
                    onPan={(e, info) => {
                        // Actualización directa y acumulativa para evitar límites
                        scrollX.set(scrollX.get() + info.delta.x)
                    }}
                    onPanEnd={handleDragEnd}
                    className="absolute inset-0 z-[100] cursor-grab active:cursor-grabbing touch-none"
                />
            </div>

            {/* Puntos de Navegación */}
            <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex items-center gap-4 z-50">
                {PROJECTS.map((_, i) => {
                    const dotIndex = (activeIndex % PROJECTS.length + PROJECTS.length) % PROJECTS.length
                    return (
                        <motion.div 
                            key={i} 
                            animate={{ 
                                width: i === dotIndex ? 32 : 6,
                                backgroundColor: i === dotIndex ? "#ff5500" : "rgba(255,255,255,0.1)"
                            }}
                            className="h-1 rounded-full transition-colors duration-500" 
                        />
                    )
                })}
            </div>
        </section>
    )
}
