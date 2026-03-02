"use client"

import React, { useState, useCallback, useMemo, useRef, useEffect, memo } from "react"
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

/* ───────────────── Project data ───────────────── */

interface ProjectItem {
    id: string
    title: string
    techCount: number
    image: string
    video?: string
}

const PROJECTS: ProjectItem[] = [
    { id: "victoria-highlanders", title: "Victoria Highlanders", techCount: 5, image: "/projects/victoria-highlanders.jpg", video: "/projects/victoria-highlanders-tour.mp4" },
    { id: "sweet-franny", title: "Sweet Franny", techCount: 4, image: "/projects/sweetfranny.jpg", video: "/projects/sweetfranny-tour.mp4" },
    { id: "jabg-portfolio", title: "JABG Portfolio", techCount: 4, image: "/projects/jabg.jpg", video: "/projects/jabg-tour.mp4" },
]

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

const FRONT_SHADOW_STYLE = {
    boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)",
} as const

const wrap = (i: number) => ((i % TOTAL) + TOTAL) % TOTAL

/* ───────────────── Hook: section visibility ───────────────── */

function useSectionVisible() {
    const ref = useRef<HTMLElement>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const obs = new IntersectionObserver(
            ([entry]) => setVisible(entry.isIntersecting),
            { threshold: 0.1 },
        )
        obs.observe(el)
        return () => obs.disconnect()
    }, [])

    return { ref, visible }
}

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
    const { ref: sectionRef, visible: sectionVisible } = useSectionVisible()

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

    return (
        <section ref={sectionRef} className="relative bg-black py-20 lg:py-28 overflow-hidden content-auto">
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
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            {t("titleAccent")}
                        </span>
                    </h2>
                </motion.div>
            </div>

            {/* ══════════ Mobile: drag stack ══════════ */}
            <div className="lg:hidden relative w-full px-5">
                <div className="relative w-full" style={MOBILE_STACK_PADDING}>
                    {visible.map(({ project, posIdx }) =>
                        posIdx === SPREAD ? (
                            <MobileFrontCard
                                key={`${project.id}-${posIdx}`}
                                project={project}
                                onSwipeLeft={cycleForward}
                                onSwipeRight={cycleBackward}
                                sectionVisible={sectionVisible}
                            />
                        ) : (
                            <BackCard
                                key={`${project.id}-${posIdx}`}
                                project={project}
                                posIdx={posIdx}
                                mobile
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
                    <span className="text-white/80 text-[13px] font-medium tracking-[0.1em] uppercase">{t("dragLabel")}</span>
                </motion.div>

                <div className="relative w-full" style={DESKTOP_STACK_PADDING}>
                    {visible.map(({ project, posIdx }) =>
                        posIdx === SPREAD ? (
                            <FrontCard
                                key={`${project.id}-${posIdx}`}
                                project={project}
                                onSwipeLeft={cycleForward}
                                onSwipeRight={cycleBackward}
                                sectionVisible={sectionVisible}
                            />
                        ) : (
                            <BackCard
                                key={`${project.id}-${posIdx}`}
                                project={project}
                                posIdx={posIdx}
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
    sectionVisible,
}: {
    project: ProjectItem
    onSwipeLeft: () => void
    onSwipeRight: () => void
    sectionVisible: boolean
}) {
    const pos = POSITIONS[SPREAD]
    const dragX = useMotionValue(0)
    const dragRotate = useTransform(dragX, [-500, 500], [-6, 6])
    const videoRef = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        const v = videoRef.current
        if (!v) return
        if (sectionVisible) {
            v.play().catch(() => {})
        } else {
            v.pause()
        }
    }, [sectionVisible, project.id])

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
                className="w-full h-full rounded-xl lg:rounded-2xl overflow-hidden bg-black/60 backdrop-blur-xl border border-white/[0.08] flex flex-col cursor-grab active:cursor-grabbing"
                style={{
                    x: dragX,
                    rotate: dragRotate,
                    ...FRONT_SHADOW_STYLE,
                }}
                drag="x"
                dragConstraints={DRAG_CONSTRAINTS}
                dragElastic={0.25}
                onDragEnd={handleDragEnd}
            >
                <div className="relative flex-1 mx-3 mt-3 rounded-lg overflow-hidden">
                    {project.video ? (
                        <video
                            ref={videoRef}
                            src={project.video}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="auto"
                            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                        />
                    ) : (
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover pointer-events-none select-none"
                            quality={80}
                            draggable={false}
                            sizes="(max-width: 768px) 92vw, 1100px"
                        />
                    )}
                </div>
                <div className="px-5 py-4 flex items-center justify-center">
                    <h3 className="font-title font-normal text-[1.2rem] lg:text-[1.4rem] leading-[1.15] tracking-[-0.01em] text-white/80 text-center">
                        {project.title}
                    </h3>
                </div>
            </motion.div>
        </motion.div>
    )
})

/* ───────────────────────── Back Card (no video, image only) ───────────────────────── */

const BackCard = memo(function BackCard({
    project,
    posIdx,
    mobile,
}: {
    project: ProjectItem
    posIdx: number
    mobile?: boolean
}) {
    const pos = POSITIONS[posIdx]
    const rounded = mobile ? "rounded-lg" : "rounded-xl lg:rounded-2xl"
    const innerRound = mobile ? "rounded-md" : "rounded-lg"
    const mx = mobile ? "mx-2.5 mt-2.5" : "mx-3 mt-3"
    const titleSize = mobile
        ? "text-[1.2rem] leading-[1.15]"
        : "text-[1.2rem] lg:text-[1.4rem] leading-[1.15]"

    return (
        <motion.div
            className="absolute inset-0 will-change-transform pointer-events-none"
            style={{ zIndex: pos.z }}
            animate={{ x: pos.x, rotate: pos.rotate, scale: pos.scale }}
            transition={CARD_SPRING}
        >
            <div
                className={`w-full h-full ${rounded} overflow-hidden bg-black/60 backdrop-blur-xl border border-white/[0.08] flex flex-col`}
                style={{ opacity: pos.opacity }}
            >
                <div className={`relative flex-1 ${mx} ${innerRound} overflow-hidden`}>
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover pointer-events-none select-none"
                        quality={40}
                        draggable={false}
                        sizes={mobile ? "400px" : "600px"}
                        loading="lazy"
                    />
                </div>
                <div className="px-5 py-4 flex items-center justify-center">
                    <h3 className={`font-title font-normal ${titleSize} tracking-[-0.01em] text-white/30 text-center`}>
                        {project.title}
                    </h3>
                </div>
            </div>
        </motion.div>
    )
})

/* ───────────────────────── Mobile Front Card ───────────────────────── */

const MobileFrontCard = memo(function MobileFrontCard({
    project,
    onSwipeLeft,
    onSwipeRight,
    sectionVisible,
}: {
    project: ProjectItem
    onSwipeLeft: () => void
    onSwipeRight: () => void
    sectionVisible: boolean
}) {
    const pos = POSITIONS[SPREAD]
    const dragX = useMotionValue(0)
    const dragRotate = useTransform(dragX, [-500, 500], [-6, 6])
    const videoRef = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        const v = videoRef.current
        if (!v) return
        if (sectionVisible) {
            v.play().catch(() => {})
        } else {
            v.pause()
        }
    }, [sectionVisible, project.id])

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
                className="w-full h-full rounded-lg overflow-hidden bg-black/60 backdrop-blur-xl border border-white/[0.08] flex flex-col cursor-grab active:cursor-grabbing"
                style={{
                    x: dragX,
                    rotate: dragRotate,
                    ...FRONT_SHADOW_STYLE,
                }}
                drag="x"
                dragConstraints={DRAG_CONSTRAINTS}
                dragElastic={0.25}
                onDragEnd={handleDragEnd}
            >
                <div className="relative flex-1 mx-2.5 mt-2.5 rounded-md overflow-hidden">
                    {project.video ? (
                        <video
                            ref={videoRef}
                            src={project.video}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="auto"
                            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                        />
                    ) : (
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover pointer-events-none select-none"
                            quality={80}
                            draggable={false}
                            sizes="(max-width: 768px) 92vw, 600px"
                        />
                    )}
                </div>
                <div className="px-5 py-4 flex items-center justify-center">
                    <h3 className="font-title font-normal text-[1.2rem] leading-[1.15] tracking-[-0.01em] text-white/80 text-center">
                        {project.title}
                    </h3>
                </div>
            </motion.div>
        </motion.div>
    )
})
