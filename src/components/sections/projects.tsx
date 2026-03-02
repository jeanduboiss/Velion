"use client"

import { useState, useRef } from "react"
import { useTranslations } from "next-intl"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { projects } from "@/data/projects"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function Projects() {
    const t = useTranslations("Projects")
    const [currentIndex, setCurrentIndex] = useState(0)
    const [direction, setDirection] = useState(0)
    const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
    const [isHovering, setIsHovering] = useState(false)
    const imageRef = useRef<HTMLDivElement>(null)

    const currentProject = projects[currentIndex]

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
        }),
    }

    const swipeConfidenceThreshold = 10000
    const swipePower = (offset: number, velocity: number) => {
        return Math.abs(offset) * velocity
    }

    const paginate = (newDirection: number) => {
        setDirection(newDirection)
        setCurrentIndex((prevIndex) => {
            if (newDirection === 1) {
                return prevIndex === projects.length - 1 ? 0 : prevIndex + 1
            } else {
                return prevIndex === 0 ? projects.length - 1 : prevIndex - 1
            }
        })
    }

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (imageRef.current) {
            const rect = imageRef.current.getBoundingClientRect()
            setCursorPosition({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
            })
        }
    }

    return (
        <section
            id="projects-section"
            className="relative overflow-hidden bg-transparent px-4 sm:px-8 md:px-12 pt-12 sm:pt-16 md:pt-20 pb-60 sm:pb-72"
        >
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-5 h-[1px] bg-[#ff5500]" />
                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ff5500]">
                            {t("eyebrow")}
                        </span>
                    </div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="font-title font-medium text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-white"
                    >
                        {t("carouselHeading")}{" "}
                        <span className="font-serif italic font-normal bg-gradient-to-r from-[#ff5500] via-[#ff7a2e] to-[#ffaa33] bg-clip-text text-transparent">
                            {t("carouselAccent")}
                        </span>
                    </motion.h2>
                </div>

                {/* ══════════ Mobile: Osmo-style single card ══════════ */}
                <div className="lg:hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="bg-[#ff5500] rounded-3xl overflow-hidden"
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={1}
                            onDragEnd={(e, { offset, velocity }) => {
                                const swipe = swipePower(offset.x, velocity.x)
                                if (swipe < -swipeConfidenceThreshold) paginate(1)
                                else if (swipe > swipeConfidenceThreshold) paginate(-1)
                            }}
                        >
                            {/* Image / Video */}
                            <div className="relative aspect-[3/2] mx-4 mt-4 rounded-2xl overflow-hidden">
                                {currentProject.video ? (
                                    <video
                                        src={currentProject.video}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                ) : (
                                    <Image
                                        src={currentProject.image}
                                        alt={currentProject.title}
                                        fill
                                        className="object-cover"
                                        priority
                                        quality={90}
                                    />
                                )}
                            </div>

                            {/* Title + info */}
                            <div className="px-6 pt-6 pb-8">
                                <h3 className="font-title font-medium text-[1.8rem] leading-[1.05] tracking-[-0.03em] text-black">
                                    {currentProject.title}
                                </h3>
                                <p className="mt-3 text-[13px] text-black/50 font-medium">
                                    {currentProject.technologies.slice(0, 3).join(" · ")}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation arrows */}
                    <div className="flex items-center justify-center gap-3 mt-6">
                        <button
                            onClick={() => paginate(-1)}
                            className="w-11 h-11 rounded-full border border-zinc-700 flex items-center justify-center text-white hover:bg-white/10 transition-all"
                            aria-label={t("previousProject")}
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <span className="text-[13px] font-mono text-white/30 tracking-wider">
                            {String(currentIndex + 1).padStart(2, "0")}/{String(projects.length).padStart(2, "0")}
                        </span>
                        <button
                            onClick={() => paginate(1)}
                            className="w-11 h-11 rounded-full border border-zinc-700 flex items-center justify-center text-white hover:bg-white/10 transition-all"
                            aria-label={t("nextProject")}
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* ══════════ Desktop: overlapping cards (unchanged) ══════════ */}
                <div className="hidden lg:block relative min-h-[650px]">
                    {/* Botón See all projects */}
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        whileHover={{ scale: 1.05 }}
                        className="absolute -top-16 right-8 group flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-zinc-100 transition-all duration-300 overflow-hidden z-30"
                    >
                        <span className="relative z-10">{t("seeAllProjects")}</span>
                        <motion.span
                            className="relative z-10"
                            initial={{ x: 0 }}
                            whileHover={{ x: 4 }}
                            transition={{ duration: 0.3 }}
                        >
                            →
                        </motion.span>
                        <motion.div
                            className="absolute inset-0 bg-zinc-200"
                            initial={{ x: "-100%" }}
                            whileHover={{ x: 0 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                        />
                    </motion.button>

                    {/* CUADRO GRANDE (DETRÁS) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="absolute right-0 top-0 bottom-0 w-[72%] z-0"
                    >
                        <div className="bg-[#1a1a1a] border border-zinc-800/40 rounded-[2rem] p-12 pl-[52%] h-full flex flex-col justify-between min-h-[550px]">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentIndex}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex flex-col justify-between h-full"
                                >
                                    <div>
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="w-2 h-2 rounded-full bg-[#C8B888]" />
                                            <span className="text-xs text-[#C8B888] uppercase tracking-[0.2em] font-medium">
                                                {currentProject.category || t("defaultCategory")}
                                            </span>
                                        </div>
                                        <h3 className="text-5xl lg:text-6xl font-medium text-white leading-tight">
                                            {currentProject.title}
                                        </h3>
                                    </div>
                                    <div className="mt-auto pt-6">
                                        <p className="text-xs text-[#C8B888] uppercase tracking-[0.15em] font-medium mb-3">
                                            {currentProject.technologies.slice(0, 3).join(" · ")}
                                        </p>
                                        <p className="text-lg text-zinc-400 leading-relaxed italic font-medium">
                                            {currentProject.description}
                                        </p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </motion.div>

                    {/* CUADRO PEQUEÑO (DELANTE): imagen */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative z-20 w-[60%]"
                    >
                        <div
                            className="relative rounded-[2rem] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] min-h-[650px]"
                            ref={imageRef}
                            onMouseMove={handleMouseMove}
                            onMouseEnter={() => setIsHovering(true)}
                            onMouseLeave={() => setIsHovering(false)}
                        >
                            <div className="absolute inset-0">
                                <AnimatePresence initial={false} custom={direction}>
                                    <motion.div
                                        key={currentIndex}
                                        custom={direction}
                                        variants={slideVariants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{
                                            x: { type: "spring", stiffness: 300, damping: 30 },
                                            opacity: { duration: 0.2 },
                                        }}
                                        drag="x"
                                        dragConstraints={{ left: 0, right: 0 }}
                                        dragElastic={1}
                                        onDragEnd={(e, { offset, velocity }) => {
                                            const swipe = swipePower(offset.x, velocity.x)
                                            if (swipe < -swipeConfidenceThreshold) paginate(1)
                                            else if (swipe > swipeConfidenceThreshold) paginate(-1)
                                        }}
                                        className="absolute inset-0 cursor-pointer"
                                    >
                                        {currentProject.video ? (
                                            <video
                                                src={currentProject.video}
                                                autoPlay
                                                loop
                                                muted
                                                playsInline
                                                className="absolute inset-0 w-full h-full object-cover"
                                            />
                                        ) : (
                                            <Image
                                                src={currentProject.image}
                                                alt={currentProject.title}
                                                fill
                                                className="object-cover"
                                                priority
                                                quality={90}
                                            />
                                        )}
                                        {isHovering && (
                                            <motion.div
                                                className="absolute pointer-events-none z-50 px-6 py-3 bg-white text-black text-sm font-medium rounded-full shadow-2xl"
                                                style={{ left: cursorPosition.x, top: cursorPosition.y }}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.8 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                {t("viewProject")}
                                            </motion.div>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>

                    {/* Navigation arrows */}
                    <div className="absolute -bottom-20 right-8 flex items-center gap-3 z-30">
                        <button
                            onClick={() => paginate(-1)}
                            className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center text-white hover:bg-white/10 transition-all hover:border-zinc-500"
                            aria-label={t("previousProject")}
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => paginate(1)}
                            className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center text-white hover:bg-white/10 transition-all hover:border-zinc-500"
                            aria-label={t("nextProject")}
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Transición de fondo - Suavizado sutil hacia la siguiente sección */}
            <div
                aria-hidden
                className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-10"
                style={{
                    background: "linear-gradient(to bottom, transparent, rgba(5,6,8,0.5))",
                }}
            />
        </section>
    )
}
