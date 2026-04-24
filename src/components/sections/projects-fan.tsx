"use client"

import { useState, useCallback, useRef, useEffect, memo } from "react"
import { useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import {
    motion,
    useMotionValue,
    useTransform,
    animate,
    useSpring,
    AnimatePresence,
    type MotionValue,
} from "framer-motion"
import { projects } from "@/data/projects"
import { AppleDisplayMockup, BrowserMockup } from "@/components/ui/device-mockups"
import { ProjectModal } from "./project-modal"
import { Project } from "@/types/project.type"

// Intrinsic (desktop) dimensions. Mobile scales these down proportionally so
// the fan math (arc, pin positions, spacing) stays the same — we only shrink
// the visual representation.
const BASE_CARD_W = 820
const BASE_PIVOT = 1200
const BASE_HEIGHT = 720
const BASE_TOP_OFFSET = 335
const BASE_DRAG_PX_DEG = 0.08
const SLOT_DEG = 46

/** Responsive scale factor — shrinks the fan on narrow viewports so the
 *  820px card doesn't overflow a 375px phone screen. */
function computeFanScale(w: number) {
    if (w < 640) return 0.42
    if (w < 768) return 0.55
    if (w < 1024) return 0.72
    if (w < 1280) return 0.88
    return 1
}

function useFanScale() {
    // Always start at 1 so SSR and first-client render agree. Reading
    // window.innerWidth in the initializer would give 0.88 on a typical
    // desktop while SSR used 1, producing a hydration mismatch on every
    // width/height/transform downstream of `scale`. The real value is
    // applied in useEffect post-hydration.
    const [scale, setScale] = useState(1)
    useEffect(() => {
        const compute = () => setScale(computeFanScale(window.innerWidth))
        compute()
        window.addEventListener("resize", compute, { passive: true })
        return () => window.removeEventListener("resize", compute)
    }, [])
    return scale
}

export function ProjectsFan() {
    const t = useTranslations("home.projects")
    const params = useParams()
    const locale = (params?.locale as string) || "es"
    const total = projects.length
    const rotation = useMotionValue(0)

    // Client-only gate. framer-motion v11 serializes motion-driven styles
    // differently between the server (`"820px"`, `"0.7"`, `"-38"`) and the
    // client (`820`, `0.7`, `-38`), plus higher float precision in transform
    // strings — every FanCard throws a hydration mismatch. We can't use
    // `dynamic({ssr:false})` here because that triggers the CSR bailout +
    // `insertBefore` crash. Render a non-motion stub until after hydration.
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    const [isHoveringInteract, setIsHoveringInteract] = useState(false)
    const [isPressed, setIsPressed] = useState(false)
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [activeIndex, setActiveIndex] = useState(0)

    const scale = useFanScale()
    // Inverse-scale the drag sensitivity so a finger-drag moves the card the
    // same visual distance across viewports (smaller arc on mobile needs more
    // degrees/px to compensate).
    const dragPxDeg = BASE_DRAG_PX_DEG / scale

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

    useEffect(() => {
        return rotation.on("change", (v: number) => {
            const normalizedRotation = ((-v % (total * SLOT_DEG)) + (total * SLOT_DEG)) % (total * SLOT_DEG)
            const index = Math.round(normalizedRotation / SLOT_DEG) % total
            setActiveIndex((prev) => (prev !== index ? index : prev))
        })
    }, [rotation, total])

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
        rotation.set(startRotation.current + deltaX * dragPxDeg)
    }, [rotation, mouseX, mouseY, dragPxDeg])

    const onPointerUp = useCallback(() => {
        isDragging.current = false
        setIsPressed(false)
        const currentRotation = rotation.get()
        if (Math.abs(velocity.current) > 0.2) {
            const momentum = velocity.current * 150
            const targetSnap = Math.round((currentRotation + momentum) / SLOT_DEG) * SLOT_DEG
            animate(rotation, targetSnap, {
                type: "spring", stiffness: 45, damping: 25, mass: 1,
                velocity: velocity.current * dragPxDeg * 100,
                restDelta: 0.01,
            })
        } else {
            animate(rotation, Math.round(currentRotation / SLOT_DEG) * SLOT_DEG, {
                type: "spring", stiffness: 150, damping: 25, mass: 0.8,
            })
        }
    }, [rotation, dragPxDeg])

    const handleProjectClick = useCallback((project: Project) => {
        setSelectedProject(project)
        setIsModalOpen(true)
    }, [])

    if (!projects.length) return null

    // Pre-hydration stub: reserves layout (same outer section + height) so
    // scroll position and page height don't jump when the real fan swaps in.
    if (!mounted) {
        return (
            <section
                id="projects-section"
                aria-hidden
                className="relative w-full pt-10 md:pt-16 pb-16 md:pb-32 overflow-hidden bg-transparent"
                style={{ minHeight: `${BASE_HEIGHT}px` }}
            />
        )
    }

    return (
        <section
            id="projects-section"
            className="relative w-full pt-10 md:pt-16 pb-16 md:pb-32 overflow-hidden group bg-transparent"
            style={{
                maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent), linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
                WebkitMaskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent), linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
                maskComposite: "intersect",
                WebkitMaskComposite: "destination-in",
            }}
        >
            {/* VELION SIGNATURE CURSOR — desktop only (no fine pointer on mobile) */}
            <div className="fixed top-0 left-0 pointer-events-none z-[999] hidden md:block">
                <motion.div
                    className="absolute"
                    style={{
                        x: textX,
                        y: textY,
                        translateX: "20px",
                        translateY: "-50%",
                        opacity: isHoveringInteract ? 1 : 0,
                    }}
                >
                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#ff5500] italic">
                        {isPressed ? "Girar" : "Drag"}
                    </span>
                </motion.div>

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
                    animate={{ width: isPressed ? 40 : 8, height: isPressed ? 4 : 8 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />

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
            <div className="container mx-auto max-w-6xl px-6 mb-8 md:mb-12">
                <div className="flex flex-col items-center text-center">
                    <div className="flex items-center gap-3 mb-4 md:mb-5">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span className="text-[10px] md:text-[11px] font-medium tracking-[0.3em] md:tracking-[0.45em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                    </div>
                    <h2 className="font-title font-medium text-[clamp(2rem,4.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-white">
                        {t("titlePrefix")}{" "}
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            {t("titleAccent")}
                        </span>
                    </h2>
                </div>
            </div>

            {/* Fan wrapper: outer takes the scaled layout height; inner keeps the
                intrinsic 720px and uses CSS transform to scale down. This keeps
                the fan math (arc, positions) stable across viewports. */}
            <div
                className="relative w-full"
                style={{ height: BASE_HEIGHT * scale }}
            >
                <div
                    className={`absolute left-1/2 top-1/2 flex items-center justify-center ${isHoveringInteract ? "cursor-none" : "cursor-default"}`}
                    style={{
                        width: BASE_CARD_W * 2.4,
                        height: BASE_HEIGHT,
                        transform: `translate(-50%, -50%) scale(${scale})`,
                        touchAction: "none",
                        perspective: "1200px",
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
            </div>

            {/* Active Project Info */}
            <div className="mt-4 md:-mt-14 mb-2">
                <AnimatePresence mode="wait">
                    {projects[activeIndex] && (
                        <motion.div
                            key={projects[activeIndex].id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="flex flex-col items-center gap-1 text-center px-6"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-5 h-px bg-[#ff5500]" />
                                <span className="font-sans text-[10px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-[#ff5500] font-bold">
                                    {projects[activeIndex].category}
                                </span>
                                <div className="w-5 h-px bg-[#ff5500]" />
                            </div>
                            <h3 className="font-title text-3xl md:text-6xl font-medium tracking-tight text-white leading-none uppercase">
                                {projects[activeIndex].title}
                            </h3>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <PaginationDots activeIndex={activeIndex} total={total} />

            <ProjectModal
                project={selectedProject}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                locale={locale}
            />
        </section>
    )
}

/* ───────────────── PaginationDots & FanCard ───────────────── */
function PaginationDots({ activeIndex, total }: { activeIndex: number; total: number }) {
    return (
        <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: total }).map((_, i) => (
                <div
                    key={i}
                    className="h-1 rounded-full transition-all duration-300"
                    style={{
                        width: activeIndex === i ? 28 : 8,
                        background: activeIndex === i ? "#ff5500" : "rgba(255,255,255,0.12)",
                    }}
                />
            ))}
        </div>
    )
}

interface FanCardProps {
    project: Project
    index: number
    rotation: MotionValue<number>
    total: number
    onClick: () => void
}

const FanCard = memo(function FanCard({ project, index, rotation, total, onClick }: FanCardProps) {
    const effDeg = useTransform(rotation, (r: number) => {
        let d = (index * SLOT_DEG + r) % (total * SLOT_DEG)
        const halfTotal = (total * SLOT_DEG) / 2
        if (d > halfTotal) d -= total * SLOT_DEG
        if (d < -halfTotal) d += total * SLOT_DEG
        return d
    })

    const x = useTransform(effDeg, (d: number) => BASE_PIVOT * Math.sin((d * Math.PI) / 180))
    const y = useTransform(effDeg, (d: number) => BASE_PIVOT * (1 - Math.cos((d * Math.PI) / 180)))
    const rotate = effDeg
    const cardScale = useTransform(effDeg, (d: number) => Math.max(0.6, 1 - Math.abs(d) * 0.0045))

    const opacity = useTransform(effDeg, (d: number) => {
        const a = Math.abs(d)
        if (a >= SLOT_DEG) return 0.7
        if (a <= SLOT_DEG * 0.4) return 1
        return 1 - (a - SLOT_DEG * 0.4) / (SLOT_DEG * 0.6) * 0.3
    })

    const zIndex = useTransform(effDeg, (d: number) => Math.round(100 - Math.abs(d)))

    return (
        <motion.div
            onClick={onClick}
            style={{
                x, y, rotate, scale: cardScale, opacity, zIndex,
                pointerEvents: "auto",
                cursor: "pointer",
                userSelect: "none",
                WebkitUserSelect: "none",
                position: "absolute",
                width: BASE_CARD_W,
                left: `calc(50% - ${BASE_CARD_W / 2}px)`,
                top: `calc(50% - ${BASE_TOP_OFFSET}px)`,
                willChange: "transform, opacity",
                transform: "translateZ(0)",
            }}
        >
            <div style={{ filter: "drop-shadow(0 44px 90px rgba(0,0,0,0.9))" }}>
                <AppleDisplayMockup src={project.image} alt={project.title}>
                    <div className="relative w-full h-full bg-[#0a0a0a]">
                        <BrowserMockup
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full"
                        />
                    </div>
                </AppleDisplayMockup>
            </div>
        </motion.div>
    )
})

FanCard.displayName = "FanCard"
