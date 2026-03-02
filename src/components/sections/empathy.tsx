"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Check, ArrowUpRight } from "lucide-react"

const INDUSTRIES = [
    { id: "saas", label: "SaaS y Tecnología" },
    { id: "ai", label: "Inteligencia Artificial" },
    { id: "sustainability", label: "Sostenibilidad" },
    { id: "education", label: "Educación" },
    { id: "creative", label: "Industrias Creativas" },
    { id: "consulting", label: "Consultoría y Servicios" },
    { id: "professional", label: "Profesionales" },
    { id: "sports", label: "Deporte" },
]

const SERVICES = [
    "Diseño y Desarrollo Web y UI/UX",
    "Desarrollo Frontend y Backend",
    "Optimización y Performance Web",
    "Marketing Digital",
]

const INDUSTRY_PROJECTS: Record<string, {
    title: string
    category: string
    image: string
    description: string
}> = {
    saas: {
        title: "Dashboard Pro",
        category: "SaaS",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
        description: "Plataforma de análisis en tiempo real",
    },
    ai: {
        title: "AI Platform",
        category: "Inteligencia Artificial",
        image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?q=80&w=800&auto=format&fit=crop",
        description: "Soluciones de machine learning aplicadas",
    },
    sustainability: {
        title: "EcoTrack",
        category: "Sostenibilidad",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop",
        description: "Monitoreo de impacto ambiental",
    },
    education: {
        title: "EduFlow",
        category: "Educación",
        image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?q=80&w=800&auto=format&fit=crop",
        description: "Plataforma de aprendizaje adaptativo",
    },
    creative: {
        title: "Gourmet Experience",
        category: "Restaurantes",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop",
        description: "Experiencia digital para gastronomía premium",
    },
    consulting: {
        title: "Presencia Ejecutiva",
        category: "Corporativo",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
        description: "Identidad corporativa de alto impacto",
    },
    professional: {
        title: "Juan Benites",
        category: "Personal Branding",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
        description: "Presencia digital personal premium",
    },
    sports: {
        title: "SportZone",
        category: "Deportes",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800&auto=format&fit=crop",
        description: "Plataforma para atletas y clubes",
    },
}

export function Empathy() {
    const [activeIndustry, setActiveIndustry] = useState("creative")
    const project = INDUSTRY_PROJECTS[activeIndustry]

    return (
        <section className="relative w-full bg-[#050505] py-20 lg:py-28 overflow-hidden">
            {/* Subtle top glow */}
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[30%] pointer-events-none"
                style={{
                    background: "radial-gradient(ellipse, rgba(255,85,0,0.04) 0%, transparent 70%)",
                }}
            />

            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-14"
                >
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                            Servicios
                        </span>
                    </div>
                    <h2 className="font-title font-medium text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-white">
                        Lo que{" "}
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            construimos
                        </span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr_320px] gap-10 lg:gap-8 xl:gap-12">

                    {/* Left: Industry sidebar */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="flex flex-col gap-1"
                    >
                        <div className="text-[10px] font-medium tracking-[0.3em] uppercase text-white/25 mb-4 flex items-center gap-2">
                            <span>Industria</span>
                            <span className="text-[#ff5500]">→</span>
                        </div>
                        {INDUSTRIES.map((industry) => (
                            <button
                                key={industry.id}
                                onClick={() => setActiveIndustry(industry.id)}
                                className={`text-left px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-300 ${
                                    activeIndustry === industry.id
                                        ? "bg-white/[0.06] text-white border border-white/[0.08]"
                                        : "text-white/35 hover:text-white/60 hover:bg-white/[0.03]"
                                }`}
                            >
                                {industry.label}
                            </button>
                        ))}
                    </motion.div>

                    {/* Center: Services checklist */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="flex flex-col justify-center gap-7"
                    >
                        {SERVICES.map((service, i) => (
                            <motion.div
                                key={service}
                                initial={{ opacity: 0, x: -15 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                                className="flex items-center gap-5 group cursor-default"
                            >
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#ff5500]/10 border border-[#ff5500]/25 flex items-center justify-center">
                                    <Check size={11} className="text-[#ff5500]" />
                                </div>
                                <span className="text-white/70 text-base md:text-lg font-medium group-hover:text-white transition-colors duration-300">
                                    {service}
                                </span>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Right: Project card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndustry}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.35 }}
                                className="rounded-2xl overflow-hidden border border-white/[0.08] bg-zinc-900/40 backdrop-blur-sm"
                            >
                                {/* Image */}
                                <div className="relative h-44">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover"
                                        sizes="320px"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                    <div className="absolute top-3 left-3">
                                        <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#ff5500] bg-black/50 border border-[#ff5500]/20 px-3 py-1 rounded-full backdrop-blur-sm">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>
                                {/* Info */}
                                <div className="p-5 flex items-center justify-between gap-3">
                                    <div>
                                        <h3 className="text-white font-title font-medium text-lg leading-tight">
                                            {project.title}
                                        </h3>
                                        <p className="text-white/35 text-sm mt-0.5">{project.description}</p>
                                    </div>
                                    <button className="flex-shrink-0 w-9 h-9 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-white hover:border-white/25 hover:bg-white/10 transition-all duration-300">
                                        <ArrowUpRight size={14} />
                                    </button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
