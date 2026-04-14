"use client"

import { useState, useCallback, useRef, useEffect, memo } from "react"
import { useTranslations } from "next-intl"
import {
    motion,
    useMotionValue,
    useTransform,
    animate,
    useSpring,
} from "framer-motion"
import { projects } from "@/data/projects"
import { AppleDisplayMockup } from "@/components/ui/device-mockups"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import { ProjectModal } from "./project-modal"
import { Project } from "@/types/project.type"

const CARD_W    = 820
const SLOT_DEG  = 52
const DRAG_PX_DEG = 0.08

export function ProjectsFan() {
    const params = useParams()
    const locale = (params?.locale as string) || "es"
    const t = useTranslations("home.projects")
    const total = projects.length
    const rotation = useMotionValue(0)
    
    const [isHoveringInteract, setIsHoveringInteract] = useState(false)
    const [isPressed, setIsPressed] = useState(false)
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    
    // Mouse Tracking RAW para sincronización total (Zero Delay)
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    
    // Suavizado ultra-rápido solo para el texto (Efecto estela elegante)
    const textX = useSpring(mouseX, { stiffness: 800, damping: 40 })
    const textY = useSpring(mouseY, { stiffness: 800, damping: 40 })

    const isDragging = useRef(false)
    const startX = useRef(0)
    const startRotation = useRef(0)
    const lastX = useRef(0)
    const lastTime = useRef(0)
    const velocity = useRef(0)

    const onPointerDown = useCallback((e: React.PointerEvent) => {
        if (!projects.length) return
        isDragging.current = true
        setIsPressed(true)
        startX.current = e.clientX
        lastX.current = e.clientX
        lastTime.current = performance.now()
        velocity.current = 0
        startRotation.current = rotation.get()
        ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
        rotation.stop()
    }, [rotation])

    const onPointerMove = useCallback((e: React.PointerEvent) => {
        mouseX.set(e.clientX)
        mouseY.set(e.clientY)

        if (!isDragging.current) return
        const now = performance.now()
        const deltaX = e.clientX - startX.current
        const dt = now - lastTime.current
        if (dt > 0) velocity.current = (e.clientX - lastX.current) / dt
        lastX.current = e.clientX
        lastTime.current = now
        rotation.set(startRotation.current + deltaX * DRAG_PX_DEG)
    }, [rotation, mouseX, mouseY])

    const onPointerUp = useCallback(() => {
        isDragging.current = false
        setIsPressed(false)
        const currentRotation = rotation.get()
        if (Math.abs(velocity.current) > 0.2) {
            const momentum = velocity.current * 150
            const targetSnap = Math.round((currentRotation + momentum) / SLOT_DEG) * SLOT_DEG
            animate(rotation, targetSnap, {
                type: "spring", stiffness: 40, damping: 20, mass: 1,
                velocity: velocity.current * DRAG_PX_DEG * 100,
                restDelta: 0.01
            })
        } else {
            animate(rotation, Math.round(currentRotation / SLOT_DEG) * SLOT_DEG, {
                type: "spring", stiffness: 150, damping: 25, mass: 0.8
            })
        }
    }, [rotation])

    const handleProjectClick = useCallback((project: Project) => {
        setSelectedProject(project)
        setIsModalOpen(true)
    }, [])

    if (!projects.length) return null

    return (
        <section 
            id="projects-section"
            className="relative w-full pt-16 pb-24 md:pb-32 overflow-hidden group bg-transparent"
            style={{
                maskImage: "linear-gradient(to bottom, black 80%, transparent 100%), linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
                WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%), linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
                maskComposite: "intersect",
                WebkitMaskComposite: "destination-in",
            }}
        >
            {/* VELION SIGNATURE CURSOR - Minimalismo Puro */}
            <div className="fixed top-0 left-0 pointer-events-none z-[999] hidden md:block">
                
                {/* Texto "DRAG" con estela elegante */}
                <motion.div
                    className="absolute"
                    style={{
                        x: textX,
                        y: textY,
                        translateX: "20px", // Offset lateral elegante
                        translateY: "-50%",
                        opacity: isHoveringInteract ? 1 : 0,
                    }}
                >
                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#ff5500] italic">
                        {isPressed ? "Girar" : "Drag"}
                    </span>
                </motion.div>

                {/* El Punto de Precisión (Sincronización Total) */}
                <motion.div
                    className="absolute bg-[#ff5500]"
                    style={{
                        x: mouseX,
                        y: mouseY,
                        translateX: "-50%",
                        translateY: "-50%",
                        borderRadius: "999px",
                        opacity: isHoveringInteract ? 1 : 0,
                    }}
                    animate={{
                        width: isPressed ? 40 : 8,
                        height: isPressed ? 4 : 8,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />

                {/* Círculo de expansión al presionar */}
                <motion.div
                    className="absolute border border-[#ff5500]/30 rounded-full"
                    style={{
                        x: mouseX,
                        y: mouseY,
                        translateX: "-50%",
                        translateY: "-50%",
                    }}
                    animate={{
                        width: isPressed ? 80 : 0,
                        height: isPressed ? 80 : 0,
                        opacity: isPressed ? 1 : 0,
                    }}
                />
            </div>

            {/* Encabezado */}
            <div className="container mx-auto max-w-6xl px-6 mb-12">
                <div className="flex flex-col items-center text-center">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span className="text-[11px] font-medium tracking-[0.45em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                    </div>
                    <h2 className="font-title font-medium text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-white">
                        {t("titlePrefix")}{" "}
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            {t("titleAccent")}
                        </span>
                    </h2>
                    <p className="mt-5 font-sans text-base text-white/40 max-w-lg leading-relaxed">
                        {t("subtitle")}
                    </p>
                </div>
            </div>

            <div
                className={`relative flex items-center justify-center ${isHoveringInteract ? 'cursor-none' : 'cursor-default'}`}
                style={{ 
                    height: 720, 
                    touchAction: "none", 
                    perspective: "1200px" 
                }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onMouseEnter={() => setIsHoveringInteract(true)}
                onMouseLeave={() => setIsHoveringInteract(false)}
            >
                {projects.map((project, i) => (
                    <FanCard
                        key={project.id}
                        project={project}
                        index={i}
                        rotation={rotation}
                        total={total}
                        onClick={() => handleProjectClick(project)}
                    />
                ))}
            </div>

            <PaginationDots rotation={rotation} total={total} />

            <div className="flex flex-col items-center gap-6 mt-12 mb-8">
                <Link href={`/${locale}/proyectos`} suppressHydrationWarning>
                    <motion.button
                        whileHover={{ scale: 1.05, backgroundColor: "#ff5500", boxShadow: "0 0 24px 4px rgba(255,85,0,0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative h-12 px-8 rounded-full bg-white text-black text-[14px] font-semibold flex items-center gap-2 overflow-hidden transition-colors duration-300 hover:text-white"
                    >
                        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-[200%] transition-transform duration-500 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none" />
                        <span className="relative z-10">Ver todos los proyectos</span>
                        <ArrowUpRight size={15} className="relative z-10" />
                    </motion.button>
                </Link>
            </div>

            <ProjectModal 
                project={selectedProject}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                locale={locale}
            />
        </section>
    )
}

/* ───────────────── PaginationDots & FanCard (Sin cambios) ───────────────── */
function PaginationDots({ rotation, total }: { rotation: any, total: number }) {
    const [activeIndex, setActiveIndex] = useState(0)
    const SLOT_DEG = 52

    useEffect(() => {
        return rotation.on("change", (v: number) => {
            const normalizedRotation = ((-v % (total * SLOT_DEG)) + (total * SLOT_DEG)) % (total * SLOT_DEG)
            const index = Math.round(normalizedRotation / SLOT_DEG) % total
            if (index !== activeIndex) setActiveIndex(index)
        })
    }, [rotation, total, activeIndex])

    return (
        <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: total }).map((_, i) => (
                <div
                    key={i}
                    className="h-1 rounded-full transition-all duration-300"
                    style={{
                        width:      activeIndex === i ? 28 : 8,
                        background: activeIndex === i ? "#ff5500" : "rgba(255,255,255,0.12)",
                    }}
                />
            ))}
        </div>
    )
}

const FanCard = memo(({
    project,
    index,
    rotation,
    total,
    onClick,
}: {
    project:  any
    index:    number
    rotation: any
    total:    number
    onClick:  () => void
}) => {
    const SLOT_DEG = 52
    const PIVOT = 1200
    
    const effDeg = useTransform(rotation, (r: number) => {
        let d = (index * SLOT_DEG + r) % (total * SLOT_DEG)
        const halfTotal = (total * SLOT_DEG) / 2
        if (d > halfTotal) d -= total * SLOT_DEG
        if (d < -halfTotal) d += total * SLOT_DEG
        return d
    })

    const x = useTransform(effDeg, (d: number) => PIVOT * Math.sin((d * Math.PI) / 180))
    const y = useTransform(effDeg, (d: number) => PIVOT * (1 - Math.cos((d * Math.PI) / 180)))
    const rotate = effDeg
    const scale = useTransform(effDeg, (d: number) => Math.max(0.6, 1 - Math.abs(d) * 0.0045))
    
    const opacity = useTransform(effDeg, (d: number) => {
        const a = Math.abs(d)
        if (a >= SLOT_DEG) return 0
        if (a <= SLOT_DEG * 0.4) return 1
        return 1 - (a - SLOT_DEG * 0.4) / (SLOT_DEG * 0.6)
    })

    const zIndex = useTransform(effDeg, (d: number) => Math.round(100 - Math.abs(d)))

    const words = project.title.split(" ")
    const firstWord = words[0]
    const remainingWords = words.slice(1).join(" ")

    return (
        <motion.div
            onClick={onClick}
            style={{
                x, y, rotate, scale, opacity, zIndex,
                pointerEvents:    "auto",
                cursor:           "pointer",
                userSelect:       "none",
                WebkitUserSelect: "none",
                position:         "absolute",
                width:            CARD_W,
                left:             `calc(50% - ${CARD_W / 2}px)`,
                top:              "calc(50% - 335px)",
                willChange:       "transform, opacity",
                transform:        "translateZ(0)"
            }}
        >
            <div style={{ filter: "drop-shadow(0 44px 90px rgba(0,0,0,0.9))" }}>
                <AppleDisplayMockup src={project.image} alt={project.title} />
            </div>

            <div className="mt-10 text-center px-4">
                <h3 className="font-title font-medium text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.04em] drop-shadow-md mb-2">
                    <span className="text-white">{firstWord}</span>{" "}
                    <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                        {remainingWords}
                    </span>
                </h3>
                <span className="block text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                    {project.category}
                </span>
            </div>
        </motion.div>
    )
})

FanCard.displayName = "FanCard"
