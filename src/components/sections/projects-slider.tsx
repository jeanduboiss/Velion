"use client"

import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import { MacbookMockup, IPhoneMockup } from "@/components/ui/device-mockups"

/* ───────────────────────── Types & Data ───────────────────────── */

interface Project {
    id: string
    title: string
    category: string
    image: string
    url?: string
}

const PROJECTS: Project[] = [
    {
        id: "victoria",
        title: "Victoria Highlanders",
        category: "Sports Platform",
        image: "/projects/victoria-highlanders.png",
        url: "https://highlandersfc.ca/",
    },
    {
        id: "sweetfranny",
        title: "Sweet Franny",
        category: "E-commerce / Bakery",
        image: "/projects/sweetfranny.jpg",
        url: "https://sweetfranny.com/",
    },
    {
        id: "jabg",
        title: "JABG Portfolio",
        category: "Architecture Portfolio",
        image: "/projects/jabg.jpg",
        url: "https://jabg.pe/",
    }
]

/* ───────────────────────── Main Section ───────────────────────── */

export function ProjectsSlider() {
    const t = useTranslations("Projects")

    // Estilos de abanico para recrear la imagen de referencia
    const getFanStyles = (index: number) => {
        // En la imagen: el de la izquierda está inclinado hacia la derecha, el de la derecha hacia la izquierda
        const rotations = [12, 0, -12]
        const yOffsets = [40, 0, 40]
        const xOffsets = [-120, 0, 120]

        return {
            initial: { 
                opacity: 0, 
                rotate: 0, 
                y: 100,
                x: 0,
                scale: 0.9 
            },
            whileInView: { 
                opacity: 1, 
                rotate: rotations[index], 
                y: yOffsets[index],
                x: xOffsets[index],
                scale: 1,
                transition: {
                    type: "spring",
                    stiffness: 60,
                    damping: 20,
                    delay: index * 0.2
                }
            },
            viewport: { once: true, margin: "-100px" }
        }
    }

    const getMockup = (index: number, project: Project) => {
        if (index === 1) {
            return (
                <MacbookMockup
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full drop-shadow-[0_50px_50px_rgba(0,0,0,0.8)]"
                />
            )
        }
        return (
            <IPhoneMockup
                src={project.image}
                alt={project.title}
                className="w-[75%] mx-auto drop-shadow-[0_40px_40px_rgba(0,0,0,0.6)]"
            />
        )
    }

    return (
        <section className="relative w-full py-32 md:py-48 lg:py-64 overflow-hidden bg-transparent">
            {/* Curved Dotted Line (Visual Guide from Screenshot) */}
            <div className="absolute top-[60%] left-1/2 -translate-x-1/2 w-[120%] h-[400px] pointer-events-none -z-10 opacity-20">
                <svg width="100%" height="100%" viewBox="0 0 1400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                    <path 
                        d="M0 300C350 100 1050 100 1400 300" 
                        stroke="white" 
                        strokeWidth="2" 
                        strokeDasharray="8 12" 
                        strokeLinecap="round"
                    />
                </svg>
            </div>

            <div className="container relative z-20 px-8 mx-auto">
                {/* Header Area */}
                <div className="text-center mb-24 lg:mb-40">
                    <motion.h2 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-7xl lg:text-9xl font-title tracking-tighter text-white leading-[0.85]"
                    >
                        {t("title")} <br />
                        <span className="font-serif italic font-normal text-[#ff5500] inline-block mt-4">
                            {t("titleAccent")}
                        </span>
                    </motion.h2>
                </div>

                {/* The Fan Display (MacOS & iPhone) */}
                <div className="relative flex items-center justify-center min-h-[450px] sm:min-h-[600px] lg:min-h-[850px]">
                    {PROJECTS.map((project, index) => (
                        <motion.div
                            key={project.id}
                            {...getFanStyles(index)}
                            style={{ zIndex: index === 1 ? 30 : 10 }}
                            className={`absolute w-full max-w-[280px] sm:max-w-[480px] lg:max-w-[900px] origin-center`}
                        >
                            <div className="relative group cursor-pointer">
                                {getMockup(index, project)}
                                
                                {/* Info Overlay on Hover */}
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileHover={{ opacity: 1, scale: 1 }}
                                    className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none"
                                >
                                    <div className="bg-black/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 lg:p-12 w-full max-w-sm shadow-[0_0_100px_rgba(0,0,0,0.5)]">
                                        <span className="text-[#ff5500] text-xs font-serif italic mb-3 block uppercase tracking-[0.3em]">
                                            {project.category}
                                        </span>
                                        <h3 className="text-white text-2xl lg:text-4xl font-bold mb-4 tracking-tight">
                                            {project.title}
                                        </h3>
                                        <div className="w-12 h-0.5 bg-gradient-to-r from-[#ff5500] to-transparent mb-6" />
                                        <p className="text-zinc-400 text-sm lg:text-base font-medium">
                                            Explora la ingeniería detrás de este producto →
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Action */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    className="flex justify-center mt-32 lg:mt-56"
                >
                    <button className="group relative px-12 py-6 rounded-full bg-white text-black text-sm lg:text-xl font-bold transition-all duration-500 hover:bg-[#ff5500] hover:text-white shadow-[0_20px_60px_rgba(255,255,255,0.05)]">
                        <span className="relative z-10">Ver Portfolio Velion</span>
                    </button>
                </motion.div>
            </div>

            {/* Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none -z-20">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#050505]" />
                <div className="absolute top-[40%] left-[30%] w-[50%] h-[50%] bg-[#ff5500]/10 blur-[180px] rounded-full" />
                <div className="absolute bottom-[20%] right-[30%] w-[40%] h-[40%] bg-[#4968a9]/10 blur-[180px] rounded-full" />
            </div>
        </section>
    )
}


