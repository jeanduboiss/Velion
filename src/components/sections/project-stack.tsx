"use client"

import React, { useState, useCallback, useMemo, useRef, memo } from "react"
import {
    motion,
    useMotionValue,
    useTransform,
    useSpring,
    animate as fmAnimate,
    type PanInfo,
} from "framer-motion"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { ArrowUpRight } from "lucide-react"

/* ───────────────── Project data ───────────────── */

const PROJECTS = [
    { id: "liga-sports", title: "Liga Deportiva", techCount: 5, image: "https://picsum.photos/seed/velion1/1200/750" },
    { id: "erp-corporativo", title: "ERP Corporativo", techCount: 4, image: "https://picsum.photos/seed/velion2/1200/750" },
    { id: "fintech-dashboard", title: "Dashboard Fintech", techCount: 4, image: "https://picsum.photos/seed/velion3/1200/750" },
    { id: "saas-booking", title: "SaaS Booking", techCount: 5, image: "https://picsum.photos/seed/velion4/1200/750" },
    { id: "ecommerce-premium", title: "E-commerce Premium", techCount: 4, image: "https://picsum.photos/seed/velion5/1200/750" },
    { id: "fitness-app", title: "Fitness App", techCount: 4, image: "https://picsum.photos/seed/velion6/1200/750" },
] as const

type ProjectItem = (typeof PROJECTS)[number]

/* ───────────────── Constants ───────────────── */

const TOTAL = PROJECTS.length
const SWIPE_THRESHOLD = 160
const SPREAD = 2

const CARD_SPRING = { type: "spring" as const, stiffness: 22, damping: 8, mass: 2.5 }
const DRAG_SNAP = { type: "spring" as const, stiffness: 30, damping: 10, mass: 2 }
const DRAG_RETURN = { type: "spring" as const, stiffness: 40, damping: 14, mass: 1.8 }
const DRAG_CONSTRAINTS = { left: 0, right: 0 }

const POSITIONS = [
    { x: "-18%", rotate: -5, scale: 0.86, z: 20, opacity: 0.2 },
    { x: "-9%", rotate: -2.5, scale: 0.93, z: 35, opacity: 0.45 },
    { x: "0%", rotate: 0, scale: 1, z: 50, opacity: 1 },
    { x: "9%", rotate: 2.5, scale: 0.93, z: 35, opacity: 0.45 },
    { x: "18%", rotate: 5, scale: 0.86, z: 20, opacity: 0.2 },
] as const

const HEADER_TRANSITION = { duration: 0.6 }
const HEADER_INITIAL = { opacity: 0, y: 20 }
const HEADER_ANIMATE = { opacity: 1, y: 0 }
const VIEWPORT_ONCE = { once: true }

/* ───────────────── Inline style constants ───────────────── */

const CURSOR_STYLE = {
    translateX: "-50%",
    translateY: "-50%",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(16px) saturate(140%)",
    WebkitBackdropFilter: "blur(16px) saturate(140%)",
    boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.1), 0 8px 24px -8px rgba(0,0,0,0.3)",
} as const

const DESKTOP_STACK_PADDING = { paddingBottom: "60%" } as const
const MOBILE_STACK_PADDING = { paddingBottom: "100%" } as const

const FRONT_CARD_INNER_STYLE = {
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)",
} as const

const BACK_CARD_BORDER_STYLE = {
    border: "1px solid rgba(255,255,255,0.04)",
} as const

const MOBILE_FRONT_SHADOW_STYLE = {
    boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)",
} as const

const wrap = (i: number) => ((i % TOTAL) + TOTAL) % TOTAL

/* ═══════════════════════════ Main ═══════════════════════════ */

export function ProjectStack() {
    const t = useTranslations("Projects")
    const [centerIdx, setCenterIdx] = useState(0)
    const [cursorVisible, setCursorVisible] = useState(false)
    const cursorX = useMotionValue(0)
    const cursorY = useMotionValue(0)
    const springX = useSpring(cursorX, { stiffness: 300, damping: 25 })
    const springY = useSpring(cursorY, { stiffness: 300, damping: 25 })
    const stackRef = useRef<HTMLDivElement>(null)

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        const rect = stackRef.current?.getBoundingClientRect()
        if (!rect) return
        cursorX.set(e.clientX - rect.left)
        cursorY.set(e.clientY - rect.top)
    }, [cursorX, cursorY])

    const cycleForward = useCallback(() => setCenterIdx((p) => wrap(p + 1)), [])
    const cycleBackward = useCallback(() => setCenterIdx((p) => wrap(p - 1)), [])

    const showCursor = useCallback(() => setCursorVisible(true), [])
    const hideCursor = useCallback(() => setCursorVisible(false), [])

    const technologiesLabel = t("technologies")

    const visible = useMemo(() => {
        const items: { project: ProjectItem; posIdx: number }[] = []
        for (let offset = -SPREAD; offset <= SPREAD; offset++) {
            items.push({
                project: PROJECTS[wrap(centerIdx + offset)],
                posIdx: offset + SPREAD,
            })
        }
        return items
    }, [centerIdx])

    const currentProject = PROJECTS[centerIdx]

    return (
        <section className="relative bg-black py-20 lg:py-28 overflow-hidden content-auto">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-10 lg:mb-20">
                <motion.div
                    initial={HEADER_INITIAL}
                    whileInView={HEADER_ANIMATE}
                    viewport={VIEWPORT_ONCE}
                    transition={HEADER_TRANSITION}
                >
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                    </div>
                    <h2 className="font-title font-medium text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-white">
                        {t("title")}{" "}
                        <span className="font-serif italic font-normal text-[#ff5500]">
                            {t("titleAccent")}
                        </span>
                    </h2>
                </motion.div>
            </div>

            {/* ══════════ Mobile: Osmo-style orange card + drag stack ══════════ */}
            <div className="lg:hidden relative w-full px-5">
                <div className="relative w-full" style={MOBILE_STACK_PADDING}>
                    {visible.map(({ project, posIdx }) =>
                        posIdx === SPREAD ? (
                            <MobileFrontCard
                                key={project.id}
                                project={project}
                                onSwipeLeft={cycleForward}
                                onSwipeRight={cycleBackward}
                            />
                        ) : (
                            <MobileBackCard
                                key={project.id}
                                project={project}
                                posIdx={posIdx}
                            />
                        ),
                    )}
                </div>
            </div>

            {/* ══════════ Desktop: stacked cards ══════════ */}
            <div
                ref={stackRef}
                className="relative w-full px-4 sm:px-8 md:px-16 lg:px-24 mx-auto max-w-[1200px] hidden lg:block"
                onMouseMove={handleMouseMove}
                onMouseEnter={showCursor}
                onMouseLeave={hideCursor}
            >
                {/* Drag cursor */}
                <motion.div
                    className="absolute top-0 left-0 w-20 h-20 rounded-full flex items-center justify-center pointer-events-none z-[60] border border-white/15"
                    style={{
                        x: springX,
                        y: springY,
                        ...CURSOR_STYLE,
                    }}
                    animate={{ scale: cursorVisible ? 1 : 0, opacity: cursorVisible ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <span className="text-white/80 text-[13px] font-medium tracking-[0.1em] uppercase">drag</span>
                </motion.div>

                <div className="relative w-full" style={DESKTOP_STACK_PADDING}>
                    {visible.map(({ project, posIdx }) =>
                        posIdx === SPREAD ? (
                            <FrontCard
                                key={project.id}
                                project={project}
                                onSwipeLeft={cycleForward}
                                onSwipeRight={cycleBackward}
                                technologiesLabel={technologiesLabel}
                            />
                        ) : (
                            <BackCard
                                key={project.id}
                                project={project}
                                posIdx={posIdx}
                                technologiesLabel={technologiesLabel}
                            />
                        ),
                    )}
                </div>
            </div>
        </section>
    )
}

/* ───────────────────────── Front Card (interactive) ───────────────────────── */

const FrontCard = memo(function FrontCard({
    project,
    onSwipeLeft,
    onSwipeRight,
    technologiesLabel,
}: {
    project: ProjectItem
    onSwipeLeft: () => void
    onSwipeRight: () => void
    technologiesLabel: string
}) {
    const pos = POSITIONS[SPREAD]
    const dragX = useMotionValue(0)
    const dragRotate = useTransform(dragX, [-500, 500], [-6, 6])

    const handleDragEnd = useCallback(
        (_: unknown, info: PanInfo) => {
            if (Math.abs(info.offset.x) > SWIPE_THRESHOLD) {
                fmAnimate(dragX, 0, DRAG_SNAP)
                if (info.offset.x > 0) onSwipeRight()
                else onSwipeLeft()
            } else {
                fmAnimate(dragX, 0, DRAG_RETURN)
            }
        },
        [dragX, onSwipeLeft, onSwipeRight],
    )

    return (
        <motion.div
            className="absolute inset-0 will-change-transform"
            style={{ zIndex: pos.z }}
            animate={{ x: pos.x, rotate: pos.rotate, scale: pos.scale }}
            transition={CARD_SPRING}
        >
            <motion.div
                className="w-full h-full rounded-[1.25rem] lg:rounded-[1.75rem] flex flex-col p-5 lg:p-6 demo-card-bg cursor-grab active:cursor-grabbing"
                style={{
                    x: dragX,
                    rotate: dragRotate,
                    ...FRONT_CARD_INNER_STYLE,
                }}
                drag="x"
                dragConstraints={DRAG_CONSTRAINTS}
                dragElastic={0.25}
                onDragEnd={handleDragEnd}
            >
                <div className="relative flex-1 rounded-xl lg:rounded-2xl overflow-hidden bg-zinc-900">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover pointer-events-none select-none"
                        quality={80}
                        draggable={false}
                        sizes="(max-width: 768px) 92vw, 1100px"
                    />
                </div>
                <CardFooter title={project.title} techCount={project.techCount} isFront technologiesLabel={technologiesLabel} />
            </motion.div>
        </motion.div>
    )
})

/* ───────────────────────── Back Card (no drag, no inner motion) ───────────────────────── */

const BackCard = memo(function BackCard({
    project,
    posIdx,
    technologiesLabel,
}: {
    project: ProjectItem
    posIdx: number
    technologiesLabel: string
}) {
    const pos = POSITIONS[posIdx]

    return (
        <motion.div
            className="absolute inset-0 will-change-transform pointer-events-none"
            style={{ zIndex: pos.z }}
            animate={{ x: pos.x, rotate: pos.rotate, scale: pos.scale }}
            transition={CARD_SPRING}
        >
            <div
                className="w-full h-full rounded-[1.25rem] lg:rounded-[1.75rem] flex flex-col p-5 lg:p-6 demo-card-bg"
                style={{
                    opacity: pos.opacity,
                    ...BACK_CARD_BORDER_STYLE,
                }}
            >
                <div className="relative flex-1 rounded-xl lg:rounded-2xl overflow-hidden bg-zinc-900">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover pointer-events-none select-none"
                        quality={40}
                        draggable={false}
                        sizes="600px"
                        loading="lazy"
                    />
                </div>
                <CardFooter title={project.title} techCount={project.techCount} isFront={false} technologiesLabel={technologiesLabel} />
            </div>
        </motion.div>
    )
})

/* ───────────────────────── Mobile Front Card (Osmo orange) ───────────────────────── */

const MobileFrontCard = memo(function MobileFrontCard({
    project,
    onSwipeLeft,
    onSwipeRight,
}: {
    project: ProjectItem
    onSwipeLeft: () => void
    onSwipeRight: () => void
}) {
    const pos = POSITIONS[SPREAD]
    const dragX = useMotionValue(0)
    const dragRotate = useTransform(dragX, [-500, 500], [-6, 6])

    const handleDragEnd = useCallback(
        (_: unknown, info: PanInfo) => {
            if (Math.abs(info.offset.x) > SWIPE_THRESHOLD) {
                fmAnimate(dragX, 0, DRAG_SNAP)
                if (info.offset.x > 0) onSwipeRight()
                else onSwipeLeft()
            } else {
                fmAnimate(dragX, 0, DRAG_RETURN)
            }
        },
        [dragX, onSwipeLeft, onSwipeRight],
    )

    return (
        <motion.div
            className="absolute inset-0 will-change-transform"
            style={{ zIndex: pos.z }}
            animate={{ x: pos.x, rotate: pos.rotate, scale: pos.scale }}
            transition={CARD_SPRING}
        >
            <motion.div
                className="w-full h-full rounded-lg overflow-hidden bg-[#ff5500] flex flex-col cursor-grab active:cursor-grabbing"
                style={{
                    x: dragX,
                    rotate: dragRotate,
                    ...MOBILE_FRONT_SHADOW_STYLE,
                }}
                drag="x"
                dragConstraints={DRAG_CONSTRAINTS}
                dragElastic={0.25}
                onDragEnd={handleDragEnd}
            >
                {/* Image */}
                <div className="relative flex-1 mx-2.5 mt-2.5 rounded-md overflow-hidden">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover pointer-events-none select-none"
                        quality={80}
                        draggable={false}
                        sizes="(max-width: 768px) 92vw, 600px"
                    />
                </div>
                {/* Title centered */}
                <div className="px-5 py-4 flex items-center justify-center">
                    <h3 className="font-title font-normal text-[1.2rem] leading-[1.15] tracking-[-0.01em] text-black/70 text-center">
                        {project.title}
                    </h3>
                </div>
            </motion.div>
        </motion.div>
    )
})

/* ───────────────────────── Mobile Back Card (Osmo orange) ───────────────────────── */

const MobileBackCard = memo(function MobileBackCard({
    project,
    posIdx,
}: {
    project: ProjectItem
    posIdx: number
}) {
    const pos = POSITIONS[posIdx]

    return (
        <motion.div
            className="absolute inset-0 will-change-transform pointer-events-none"
            style={{ zIndex: pos.z }}
            animate={{ x: pos.x, rotate: pos.rotate, scale: pos.scale }}
            transition={CARD_SPRING}
        >
            <div
                className="w-full h-full rounded-lg overflow-hidden bg-[#ff5500] flex flex-col"
                style={{ opacity: pos.opacity }}
            >
                <div className="relative flex-1 mx-2.5 mt-2.5 rounded-md overflow-hidden">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover pointer-events-none select-none"
                        quality={40}
                        draggable={false}
                        sizes="400px"
                        loading="lazy"
                    />
                </div>
                <div className="px-5 py-4 flex items-center justify-center">
                    <h3 className="font-title font-normal text-[1.2rem] leading-[1.15] tracking-[-0.01em] text-black/30 text-center">
                        {project.title}
                    </h3>
                </div>
            </div>
        </motion.div>
    )
})

/* ───────────────────────── Card Footer ───────────────────────── */

const CardFooter = memo(function CardFooter({
    title,
    techCount,
    isFront,
    technologiesLabel,
}: {
    title: string
    techCount: number
    isFront: boolean
    technologiesLabel: string
}) {
    return (
        <div className="flex items-center justify-between px-2 lg:px-3 pt-3 lg:pt-3.5 pb-0.5">
            <h3
                className={`font-title font-medium text-[1rem] lg:text-[1.2rem] tracking-[-0.02em] truncate ${
                    isFront ? "text-white" : "text-white/40"
                }`}
            >
                {title}
            </h3>
            <div className="flex items-center gap-3 flex-shrink-0">
                <span
                    className={`text-[10px] lg:text-[11px] font-medium tracking-[0.12em] uppercase hidden sm:block ${
                        isFront ? "text-white/50" : "text-white/20"
                    }`}
                >
                    {techCount} {technologiesLabel}
                </span>
                <div
                    className={`w-7 h-7 lg:w-8 lg:h-8 rounded-full flex items-center justify-center ${
                        isFront ? "bg-white/10 text-white/70" : "bg-white/5 text-white/20"
                    }`}
                >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
            </div>
        </div>
    )
})
