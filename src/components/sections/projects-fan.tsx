"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { Draggable } from "gsap/Draggable"
import { useTranslations } from "next-intl"
import { projects } from "@/data/projects"
import { AppleDisplayMockup, IPhoneMockup } from "@/components/ui/device-mockups"
import { cn } from "@/lib/utils"

// Registrar plugin de GSAP
if (typeof window !== "undefined") {
    gsap.registerPlugin(Draggable)
}

export function ProjectsFan() {
    const t = useTranslations("Projects")
    const [currentIndex, setCurrentIndex] = useState(0)
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!containerRef.current) return

        const draggable = Draggable.create(containerRef.current, {
            type: "x",
            trigger: containerRef.current,
            onDragEnd() {
                const threshold = 50 
                const total = projects.length
                
                if (total === 0) return

                if (this.x < -threshold) {
                    // Siguiente (Infinito)
                    setCurrentIndex((prev) => (prev + 1) % total)
                } else if (this.x > threshold) {
                    // Anterior (Infinito)
                    setCurrentIndex((prev) => (prev - 1 + total) % total)
                }
                
                // Reset instantáneo
                gsap.set(this.target, { x: 0 })
            }
        })[0]

        return () => {
            draggable?.kill()
        }
    }, [])

    if (!projects || projects.length === 0) return null
    
    const project = projects[currentIndex]
    if (!project) return null

    return (
        <section className="relative w-full py-12 lg:py-16 overflow-hidden bg-transparent">
            {/* Hardware Showcase - Compact */}
            <div
                ref={containerRef}
                className="relative flex items-center justify-center w-full h-[300px] sm:h-[450px] lg:h-[550px] cursor-grab active:cursor-grabbing select-none px-6 max-w-6xl mx-auto"
            >
                <div key={project.id} className="relative w-full flex items-center justify-center">
                    <div className="relative w-full max-w-[300px] sm:max-w-[550px] lg:max-w-[850px]">
                        <AppleDisplayMockup
                            src={project.image}
                            alt={project.title}
                            className="w-full"
                        />
                        
                        <div className="absolute -right-[6%] -bottom-[4%] w-[22%] sm:w-[20%] z-20">
                            <IPhoneMockup
                                src={project.mobileImage || project.image}
                                alt={`${project.title} mobile`}
                                className="w-full"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Dynamic Header - Now Below Hardware */}
            <div className="text-center mt-12 lg:mt-16 z-50 pointer-events-none px-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/5 backdrop-blur-md mb-4">
                    <span className="w-1 h-1 rounded-full bg-[#ff5500]" />
                    <span className="text-[8px] font-mono uppercase tracking-[0.4em] text-white/40">
                        {project.category || "Project"}
                    </span>
                </div>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-title tracking-tighter text-white leading-tight">
                    {project.title.split(' ')[0]}{" "}
                    <span className="font-serif italic font-normal text-[#ff5500]">
                        {project.title.split(' ').slice(1).join(' ')}
                    </span>
                </h2>
            </div>

            {/* Navigation Dots */}
            <div className="mt-8 flex justify-center gap-2.5 z-50">
                {projects.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentIndex(i)}
                        className={cn(
                            "h-1 rounded-full transition-all duration-300",
                            currentIndex === i ? "w-10 bg-[#ff5500]" : "w-4 bg-white/5 hover:bg-white/10"
                        )}
                    />
                ))}
            </div>

            {/* Atmosphere */}
            <div className="absolute inset-0 -z-10 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,85,0,0.01)_0%,transparent_60%)] opacity-30" />
            </div>
        </section>
    )
}
