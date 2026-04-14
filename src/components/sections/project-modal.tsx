"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, ArrowUpRight } from "lucide-react"
import { useTranslations } from "next-intl"
import { Project } from "@/types/project.type"
import Image from "next/image"
import { useEffect, useRef } from "react"
import Lenis from "lenis"

interface ProjectModalProps {
    project: Project | null
    isOpen: boolean
    onClose: () => void
    locale: string
}

const EASE = [0.16, 1, 0.3, 1]

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.06,
            delayChildren: 0.2
        }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.5, ease: EASE }
    }
}

export function ProjectModal({ project, isOpen, onClose, locale }: ProjectModalProps) {
    const t = useTranslations("home.projects.modal")
    const scrollRef = useRef<HTMLDivElement>(null)
    const lenisRef = useRef<Lenis | null>(null)

    useEffect(() => {
        let lenis: Lenis | null = null
        let rafId: number | null = null

        if (isOpen && scrollRef.current) {
            // Desactivar scroll global y Lenis del fondo
            document.body.style.overflow = "hidden"
            if (window.__lenis) window.__lenis.stop()
            
            // Inicializar Lenis para el modal
            lenis = new Lenis({
                wrapper: scrollRef.current,
                content: scrollRef.current.querySelector('[data-lenis-content]') as HTMLElement,
                duration: 1.4,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                lerp: 0.1,
                smoothWheel: true,
                wheelMultiplier: 1.1,
                touchMultiplier: 2,
            })

            function raf(time: number) {
                lenis?.raf(time)
                rafId = requestAnimationFrame(raf)
            }
            rafId = requestAnimationFrame(raf)
            lenisRef.current = lenis

            // Resetear scroll al abrir
            if (scrollRef.current) scrollRef.current.scrollTop = 0
        }

        return () => {
            // Restaurar scroll global
            document.body.style.overflow = "unset"
            if (window.__lenis) window.__lenis.start()
            
            // Limpieza profunda
            if (lenis) {
                lenis.destroy()
            }
            if (rafId) {
                cancelAnimationFrame(rafId)
            }
            lenisRef.current = null
        }
    }, [isOpen])

    if (!project) return null

    const longDesc = project.longDescription?.[locale as "es" | "en"] || project.description
    const solutionText = project.solution?.[locale as "es" | "en"]

    return (
        <AnimatePresence mode="wait">
            {isOpen && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-10">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    {/* Contenedor Modal (High-Performance Liquid Glass) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 15 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="relative w-full max-w-7xl h-full max-h-[90vh] overflow-hidden rounded-[3.5rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col group will-change-[transform,opacity]"
                    >
                        {/* Liquid Glass Layers (Optimized) */}
                        <div className="absolute inset-0 -z-20 bg-zinc-950/40 backdrop-blur-[30px]" />
                        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white/[0.05] to-transparent" />
                        
                        {/* Decorative mesh */}
                        <div className="absolute -top-[30%] -left-[20%] w-[80%] h-[80%] bg-[#c2210f]/10 blur-[120px] rounded-full pointer-events-none" />
                        <div className="absolute -bottom-[30%] -right-[20%] w-[80%] h-[80%] bg-[#e87121]/10 blur-[120px] rounded-full pointer-events-none" />

                        <div className="absolute inset-0 border border-white/10 rounded-[3.5rem] pointer-events-none" />

                        {/* Close Button */}
                        <div className="absolute top-8 right-10 z-50 pointer-events-none">
                            <button
                                onClick={onClose}
                                className="pointer-events-auto group flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500 backdrop-blur-md"
                            >
                                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/40 group-hover:text-white">Cerrar</span>
                                <X size={18} className="text-white group-hover:rotate-90 transition-transform duration-500" />
                            </button>
                        </div>

                        <div 
                            ref={scrollRef}
                            className="flex-1 overflow-hidden no-scrollbar relative z-10"
                        >
                            <motion.div 
                                data-lenis-content
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                            >
                                {/* ── HERO SECTION ── */}
                                <motion.section variants={itemVariants} className="relative px-8 md:px-16 lg:px-24 pt-32 pb-16">
                                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
                                        <div className="flex-1">
                                            <h1 className="font-title text-[clamp(2rem,5vw,5rem)] leading-[0.9] tracking-[-0.04em] text-white uppercase">
                                                {project.title}
                                            </h1>
                                            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-8">
                                                <span className="text-[11px] font-bold tracking-[0.5em] uppercase text-[#e87121]">
                                                    {project.category || "Case Study"}
                                                </span>
                                                <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                                <div className="flex gap-4">
                                                    {project.technologies.slice(0, 5).map(tech => (
                                                        <span key={tech} className="text-[10px] font-medium tracking-widest text-white/40 uppercase">{tech}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="shrink-0 text-right">
                                            <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-white/20 block mb-3">Lanzamiento</span>
                                            <p className="font-title text-7xl md:text-8xl text-white leading-none tracking-tighter">{project.year || "2024"}</p>
                                        </div>
                                    </div>
                                </motion.section>

                                {/* ── SECCIÓN 1: CONTEXTO ── */}
                                <motion.section variants={itemVariants} className="px-8 md:px-16 lg:px-24 py-24">
                                    <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-16 lg:gap-32">
                                        <div className="flex items-start gap-6 group">
                                            <div className="mt-2 w-3 h-3 rounded-full bg-[#c2210f] shadow-[0_0_15px_#c2210f]" />
                                            <h2 className="font-title text-4xl text-white uppercase leading-[0.9] tracking-tighter">
                                                UN POCO SOBRE <br /> {project.title}
                                            </h2>
                                        </div>
                                        <div className="max-w-4xl">
                                            <p className="font-sans text-xl md:text-2xl text-white/80 uppercase tracking-[0.05em] leading-[1.3] font-light">
                                                {longDesc}
                                            </p>
                                        </div>
                                    </div>
                                </motion.section>

                                {/* ── SECCIÓN 2: ESTRATEGIA ── */}
                                {solutionText && (
                                    <motion.section variants={itemVariants} className="px-8 md:px-16 lg:px-24 py-24">
                                        <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-16 lg:gap-32">
                                            <div className="flex items-start gap-6 group">
                                                <div className="mt-2 w-3 h-3 rounded-full bg-[#e87121] shadow-[0_0_15px_#e87121]" />
                                                <h2 className="font-title text-4xl text-white uppercase leading-[0.9] tracking-tighter">
                                                    ESTRATEGIA <br /> & SOLUCIÓN
                                                </h2>
                                            </div>
                                            <div className="max-w-4xl">
                                                <p className="font-sans text-xl md:text-2xl text-[#e87121]/80 uppercase tracking-[0.05em] leading-[1.3] font-light italic">
                                                    &quot;{solutionText}&quot;
                                                </p>
                                            </div>
                                        </div>
                                    </motion.section>
                                )}

                                {/* ── SECCIÓN: ENLACE PROYECTO ── */}
                                {project.link && (
                                    <motion.section variants={itemVariants} className="px-8 md:px-16 lg:px-24 py-12">
                                        <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-16 lg:gap-32">
                                            <div className="flex items-start gap-6 group">
                                                <div className="mt-2 w-3 h-3 rounded-full bg-[#c2210f] shadow-[0_0_15px_#c2210f]" />
                                                <h2 className="font-title text-4xl text-white uppercase leading-[0.9] tracking-tighter">
                                                    VISITAR <br /> PROYECTO
                                                </h2>
                                            </div>
                                            <div className="max-w-4xl">
                                                <a 
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group inline-flex items-center gap-8 text-white"
                                                >
                                                    <span className="font-title text-2xl md:text-3xl uppercase tracking-wider border-b border-white/10 group-hover:border-[#c2210f] transition-all pb-2">
                                                        Ir al sitio web
                                                    </span>
                                                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#c2210f] group-hover:border-[#c2210f] transition-all duration-500">
                                                        <ArrowUpRight size={28} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                                    </div>
                                                </a>
                                            </div>
                                        </div>
                                    </motion.section>
                                )}

                                {/* ── SECCIÓN 3: GALERÍA ── */}
                                {project.gallery && project.gallery.length > 0 && (
                                    <motion.section variants={itemVariants} className="px-8 md:px-16 lg:px-24 py-32">
                                        <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-16 lg:gap-32 mb-16">
                                            <div className="flex items-start gap-6 group">
                                                <div className="mt-2 w-3 h-3 rounded-full bg-[#e87121] shadow-[0_0_15px_#e87121]" />
                                                <h2 className="font-title text-4xl text-white uppercase leading-[0.9] tracking-tighter">
                                                    SNAPSHOTS <br /> VISUALES
                                                </h2>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            {project.gallery.map((img, i) => (
                                                <div key={i} className={`relative aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5 group ${i === 0 ? "md:col-span-2 aspect-[21/9]" : ""}`}>
                                                    <Image 
                                                        src={img} 
                                                        alt="Gallery item" 
                                                        fill 
                                                        className="object-cover transition-all duration-1000 group-hover:scale-105 brightness-75 group-hover:brightness-100" 
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </motion.section>
                                )}

                                {/* ── FOOTER: CTA FINAL ── */}
                                {project.link && (
                                    <motion.section variants={itemVariants} className="px-8 md:px-16 lg:px-24 py-32 text-center">
                                        <div className="max-w-4xl mx-auto">
                                            <a 
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group inline-flex items-center gap-8 text-white"
                                            >
                                                <span className="font-title text-3xl uppercase tracking-wider border-b border-white/10 group-hover:border-[#c2210f] transition-all pb-2">
                                                    Explorar Live
                                                </span>
                                                <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#c2210f] group-hover:border-[#c2210f] transition-all duration-500">
                                                    <ArrowUpRight size={28} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                                </div>
                                            </a>
                                        </div>
                                    </motion.section>
                                )}
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
