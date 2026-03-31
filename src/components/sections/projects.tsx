"use client"

import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import { projects } from "@/data/projects"
import { MacbookMockup, IPhoneMockup } from "@/components/ui/device-mockups"

export function Projects() {
    const t = useTranslations("Projects")

    // Definimos qué mockup usar para cada posición del abanico
    // Para 3 proyectos: iPhone (Izq), Macbook (Centro), iPhone (Der)
    const getMockup = (index: number, project: any) => {
        if (index === 1) {
            return (
                <MacbookMockup
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full"
                />
            )
        }
        return (
            <IPhoneMockup
                src={project.image}
                alt={project.title}
                className="w-[80%] mx-auto"
            />
        )
    }

    // Configuración del abanico basada en el índice
    const getFanStyles = (index: number) => {
        const rotations = [-15, 0, 15]
        const yOffsets = [60, 0, 60]
        const xOffsets = [-40, 0, 40]

        return {
            initial: { 
                opacity: 0, 
                rotate: 0, 
                y: 100,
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
                    stiffness: 100,
                    damping: 20,
                    delay: index * 0.1
                }
            },
            viewport: { once: true, margin: "-100px" }
        }
    }

    return (
        <section
            id="projects-section"
            className="relative overflow-hidden bg-transparent pt-12 sm:pt-16 md:pt-24 pb-32 sm:pb-48 px-6 sm:px-8 md:px-12"
        >
            <div className="max-w-7xl mx-auto relative">
                {/* Header - Centered for the fan layout */}
                <div className="text-center mb-16 sm:mb-24 lg:mb-32">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight"
                    >
                        <span className="text-zinc-600 block sm:inline">{t("headingGray")} </span>
                        <span className="text-white">{t("headingWhite")}</span>
                        <br className="hidden lg:block" />
                        <span className="text-white"> {t("headingWhite2")}</span>
                    </motion.h2>
                </div>

                {/* Fan Layout Container */}
                <div className="relative flex items-center justify-center min-h-[400px] sm:min-h-[500px] lg:min-h-[700px]">
                    {projects.slice(0, 3).map((project, index) => (
                        <motion.div
                            key={project.id}
                            {...getFanStyles(index)}
                            className={`absolute w-full max-w-[280px] sm:max-w-[400px] lg:max-w-[650px] z-${index === 1 ? 20 : 10} origin-bottom`}
                        >
                            <div className="relative group cursor-pointer">
                                {getMockup(index, project)}
                                
                                {/* Hover Info Overlay (Subtle) */}
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    whileHover={{ opacity: 1 }}
                                    className="absolute inset-0 flex flex-col items-center justify-end p-6 sm:p-10 pointer-events-none"
                                >
                                    <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-6 w-full max-w-xs transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <p className="text-[#ff5500] text-[10px] sm:text-xs font-serif italic mb-1 uppercase tracking-widest">
                                            {project.category}
                                        </p>
                                        <h3 className="text-white text-base sm:text-xl font-bold mb-1">
                                            {project.title}
                                        </h3>
                                        <p className="text-zinc-400 text-[10px] sm:text-xs line-clamp-2">
                                            {project.description}
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Action */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="flex justify-center mt-12 sm:mt-20 lg:mt-32"
                >
                    <button className="group flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black text-sm sm:text-base font-bold hover:bg-[#ff5500] hover:text-white transition-all duration-500 shadow-xl shadow-white/5">
                        <span>{t("seeAllProjects")}</span>
                        <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </button>
                </motion.div>
            </div>

            {/* Background Glows (Premium Velion Touch) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] pointer-events-none -z-10 opacity-30 sm:opacity-50">
                <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] bg-[#ff5500]/20 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[20%] right-[20%] w-[40%] h-[40%] bg-[#4968a9]/20 blur-[120px] rounded-full" />
            </div>
        </section>
    )
}

