"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { ExternalLink, MousePointer2 } from "lucide-react"
import { cn } from "@/lib/utils"

/* ───────────────────────── Types & Data ───────────────────────── */

interface Project {
    id: string
    title: string
    category: string
    color: string
    desktopImage: string
    mobileImage: string
    url?: string
}

const PROJECTS: Project[] = [
    {
        id: "victoria",
        title: "Victoria Highlanders",
        category: "Sports Platform",
        color: "#c2210f",
        desktopImage: "/projects/victoria-highlanders.png",
        mobileImage: "/projects/victoria-highlanders.png",
        url: "https://highlandersfc.ca/",
    },
    {
        id: "sweetfranny",
        title: "Sweet Franny",
        category: "E-commerce / Bakery",
        color: "#ff5500",
        desktopImage: "/projects/sweetfranny.jpg",
        mobileImage: "/projects/sweetfranny.jpg",
        url: "https://sweetfranny.com/",
    },
    {
        id: "jabg",
        title: "JABG Portfolio",
        category: "Architecture Portfolio",
        color: "#4968a9",
        desktopImage: "/projects/jabg.jpg",
        mobileImage: "/projects/jabg.jpg",
        url: "https://jabg.pe/",
    },
    {
        id: "solugrifos",
        title: "Solugrifos",
        category: "Services & Logistics",
        color: "#22c55e",
        desktopImage: "/projects/erp-screenshot.png",
        mobileImage: "/projects/erp-screenshot.png",
        url: "#",
    }
]

const INFINITE_PROJECTS = [...PROJECTS, ...PROJECTS, ...PROJECTS]

/* ───────────────────────── Components ───────────────────────── */

function MacAndIphoneMockup({ project, active }: { project: Project; active: boolean }) {
    return (
        <div className="relative w-full h-full flex items-center justify-center pt-10">
            {/* iMac Mockup */}
            <div className="relative w-[75%] lg:w-[70%] group">
                {/* Screen Frame */}
                <motion.div 
                    className="relative aspect-[16/10] bg-[#0a0a0a] rounded-[1.5rem] p-[1.2%] shadow-2xl border border-white/10 z-10"
                    animate={{ 
                        scale: active ? 1 : 0.92,
                        opacity: active ? 1 : 0.5,
                        filter: active ? "none" : "blur(1px)"
                    }}
                    transition={{ type: "spring", stiffness: 100, damping: 25 }}
                >
                    <div className="relative w-full h-full rounded-lg overflow-hidden bg-[#050505]">
                        <Image
                            src={project.desktopImage}
                            alt={project.title}
                            fill
                            className="object-cover object-top"
                            priority
                        />
                        {/* Glass reflection */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
                    </div>
                </motion.div>

                {/* iMac Stand (Support) */}
                <div className="absolute left-1/2 -translate-x-1/2 top-[98%] w-[20%] aspect-[4/3] bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] rounded-b-xl z-0" />
                <div className="absolute left-1/2 -translate-x-1/2 top-[130%] w-[35%] h-[4%] bg-[#1a1a1a] rounded-full blur-xl opacity-40" />
            </div>

            {/* iPhone Mockup (Vertical, non-diagonal, separated and higher) */}
            <motion.div 
                className="absolute right-[8%] lg:right-[12%] top-[5%] w-[18%] lg:w-[15%] aspect-[9/19] bg-[#080808] rounded-[2.5rem] border-[6px] border-[#1a1a1a] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.8)] z-20 overflow-hidden"
                animate={{ 
                    y: active ? -20 : 20,
                    scale: active ? 1 : 0.9,
                    opacity: active ? 1 : 0.4
                }}
                transition={{ type: "spring", stiffness: 120, damping: 25, delay: 0.05 }}
            >
                {/* Dynamic Island */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[35%] h-3.5 bg-black rounded-full z-30" />
                <div className="relative w-full h-full">
                    <Image
                        src={project.mobileImage}
                        alt={`${project.title} mobile`}
                        fill
                        className="object-cover object-top"
                    />
                </div>
            </motion.div>
        </div>
    )
}

export function ProjectStack() {
    const t = useTranslations("Projects")
    const [index, setIndex] = useState(PROJECTS.length)
    const x = useMotionValue(0)
    
    const dragX = useSpring(x, { stiffness: 400, damping: 40, mass: 1 })

    const handleDragEnd = (_: any, info: any) => {
        const offset = info.offset.x
        const velocity = info.velocity.x

        if (offset < -100 || velocity < -500) {
            setIndex((prev) => prev + 1)
        } else if (offset > 100 || velocity > 500) {
            setIndex((prev) => prev - 1)
        }
    }

    useEffect(() => {
        if (index >= PROJECTS.length * 2) {
            setTimeout(() => setIndex(PROJECTS.length), 0)
        } else if (index < PROJECTS.length) {
            setTimeout(() => setIndex(PROJECTS.length * 2 - 1), 0)
        }
    }, [index])

    const translateX = useTransform(dragX, (val) => {
        return `calc(${-index * 100}% + ${val}px)`
    })

    return (
        <section className="relative min-h-screen py-24 flex flex-col items-center justify-center overflow-hidden select-none">
            {/* Header */}
            <div className="container relative z-30 px-6 mb-8 text-center pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center gap-4"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff5500] animate-pulse" />
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/70">
                            {t("eyebrow")}
                        </span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-title tracking-tight text-white leading-tight">
                        {t("title")} <span className="font-serif italic font-normal text-[#ff5500]">{t("titleAccent")}</span>
                    </h2>
                </motion.div>
            </div>

            {/* Slider Viewport */}
            <div className="relative w-full max-w-7xl cursor-grab active:cursor-grabbing">
                <motion.div
                    className="flex items-center"
                    style={{ x: translateX }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={handleDragEnd}
                >
                    {INFINITE_PROJECTS.map((project, i) => (
                        <div 
                            key={`${project.id}-${i}`}
                            className="w-full shrink-0 flex items-center justify-center"
                        >
                            <div className="w-full max-w-6xl aspect-[21/11]">
                                <MacAndIphoneMockup 
                                    project={project} 
                                    active={i === index} 
                                />
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Gesture Hint */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none opacity-20 flex flex-col items-center gap-2">
                    <MousePointer2 className="animate-bounce w-4 h-4" />
                    <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40">Swipe to navigate</span>
                </div>
            </div>

            {/* Project Info Footer */}
            <div className="container relative z-30 mt-16 px-6">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={INFINITE_PROJECTS[index]?.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex flex-col items-center text-center"
                    >
                        <span className="text-[#ff5500] font-mono text-sm tracking-widest uppercase mb-2">
                            {INFINITE_PROJECTS[index]?.category}
                        </span>
                        <h3 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tighter">
                            {INFINITE_PROJECTS[index]?.title}
                        </h3>
                        {INFINITE_PROJECTS[index]?.url && (
                            <a 
                                href={INFINITE_PROJECTS[index].url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-white text-black hover:bg-[#ff5500] hover:text-white transition-all duration-500 font-bold uppercase text-xs tracking-widest"
                            >
                                {t("viewProject")}
                                <ExternalLink size={16} />
                            </a>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Ambient Background Glow */}
            <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[700px] opacity-[0.07] pointer-events-none blur-[160px] rounded-full z-0"
                style={{
                    background: `radial-gradient(circle, ${INFINITE_PROJECTS[index]?.color} 0%, transparent 70%)`
                }}
            />
        </section>
    )
}
