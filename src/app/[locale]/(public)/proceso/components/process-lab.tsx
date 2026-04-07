"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { cn } from "@/lib/utils"

interface Step {
    mainHeading: string
    subHeading: string
    description: string
    expandedSections: Array<{ heading: string; body: string }>
}

export function ProcessLab({ steps }: { steps: Step[] }) {
    const sectionRef = useRef<HTMLDivElement>(null)
    const leftSideRef = useRef<HTMLDivElement>(null)
    const [currentStep, setCurrentStep] = useState(0)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            steps.forEach((_, i) => {
                ScrollTrigger.create({
                    trigger: `.step-content-${i}`,
                    start: "top center",
                    end: "bottom center",
                    onEnter: () => setCurrentStep(i),
                    onEnterBack: () => setCurrentStep(i),
                })
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [steps])

    return (
        <section ref={sectionRef} className="relative flex flex-col lg:flex-row min-h-screen">
            
            {/* Columna Izquierda: El Núcleo Sticky (Solo Desktop) */}
            <div className="hidden lg:block lg:w-1/2 h-screen sticky top-0 overflow-hidden">
                <div ref={leftSideRef} className="absolute inset-0 flex items-center justify-center">
                    
                    {/* Visualizer Container */}
                    <div className="relative w-full max-w-lg aspect-square">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentStep}
                                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                exit={{ opacity: 0, scale: 1.1, rotate: 10 }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                className="w-full h-full relative"
                            >
                                {/* Liquid Glass Core */}
                                <div 
                                    className="absolute inset-0 rounded-[4rem] border border-white/[0.08]"
                                    style={{
                                        background: "linear-gradient(165deg, rgba(28,23,30,0.8) 0%, rgba(55,48,62,0.4) 100%)",
                                        backdropFilter: "blur(40px) saturate(150%)",
                                    }}
                                >
                                    {/* Procedural Animation based on Step */}
                                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                                        
                                        {/* Energized Orbs Inside Glass */}
                                        <motion.div 
                                            className="w-48 h-48 bg-[#ff5500] rounded-full blur-[100px] opacity-40"
                                            animate={{
                                                scale: [1, 1.2, 1],
                                                x: currentStep % 2 === 0 ? [0, 50, 0] : [0, -50, 0],
                                            }}
                                            transition={{ duration: 4, repeat: Infinity }}
                                        />

                                        {/* Technical Data Overlay */}
                                        <div className="absolute inset-0 p-12 flex flex-col justify-between">
                                            <div className="flex justify-between items-start opacity-20 font-mono text-[10px] tracking-[0.2em]">
                                                <span>MODULE_0{currentStep + 1}</span>
                                                <span>VELION_OS_v2.6</span>
                                            </div>
                                            
                                            {/* Visual Progress Dial */}
                                            <svg viewBox="0 0 100 100" className="w-full h-full opacity-10">
                                                <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="5 5" />
                                                <motion.circle 
                                                    cx="50" cy="50" r="45" fill="none" stroke="#ff5500" strokeWidth="1" 
                                                    initial={{ strokeDashoffset: 283 }}
                                                    animate={{ strokeDashoffset: 283 - (283 * ((currentStep + 1) / steps.length)) }}
                                                    style={{ strokeDasharray: 283, transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
                                                />
                                            </svg>

                                            <div className="opacity-40 font-mono text-[10px] text-center">
                                                <span className="text-[#ff5500] animate-pulse">PROCESSING_CORE_ACTIVE</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Columna Derecha: Contenido del Proceso */}
            <div className="w-full lg:w-1/2 px-6 lg:px-24">
                {steps.map((step, i) => (
                    <div 
                        key={i} 
                        className={cn(
                            `step-content-${i} min-h-screen flex flex-col justify-center py-32 lg:py-0 transition-opacity duration-700`,
                            currentStep === i ? "opacity-100" : "opacity-20"
                        )}
                    >
                        {/* Mobile Visual (Visible solo en responsive) */}
                        <div className="lg:hidden w-full aspect-square mb-12 rounded-[2rem] border border-white/10 bg-white/[0.03] flex items-center justify-center overflow-hidden">
                             <div className="w-24 h-24 bg-[#ff5500]/20 rounded-full blur-3xl animate-pulse" />
                             <span className="font-mono text-4xl text-white/10">0{i + 1}</span>
                        </div>

                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-2xl font-mono text-[#ff5500] font-bold">0{i + 1}</span>
                            <div className="h-px w-12 bg-[#ff5500]" />
                        </div>

                        <h2 className="font-title text-5xl md:text-7xl text-white mb-8 leading-[0.85] tracking-tighter">
                            {step.mainHeading.split(" ")[0]}{" "}
                            <span className="font-serif italic font-normal text-[#ff5500]">
                                {step.mainHeading.split(" ").slice(1).join(" ")}
                            </span>
                        </h2>

                        <p className="font-sans text-xs font-bold tracking-[0.4em] uppercase text-white/40 mb-10">
                            {step.subHeading}
                        </p>

                        <p className="text-white/60 text-xl leading-relaxed mb-16 max-w-xl font-light">
                            {step.description}
                        </p>

                        {/* Detailed Sub-steps */}
                        <div className="grid gap-12">
                            {step.expandedSections.map((section, j) => (
                                <div key={j} className="group">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-1 h-1 rounded-full bg-[#ff5500] group-hover:scale-[3] transition-transform duration-500" />
                                        <h4 className="text-white font-title text-2xl uppercase tracking-tight">
                                            {section.heading}
                                        </h4>
                                    </div>
                                    <p className="text-white/30 text-base leading-relaxed border-l border-white/5 pl-6 group-hover:text-white/50 group-hover:border-[#ff5500]/40 transition-all duration-500">
                                        {section.body}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
