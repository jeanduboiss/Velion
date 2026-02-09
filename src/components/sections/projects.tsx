"use client"

import { memo, useMemo } from "react"
import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { projects } from "@/data/projects"
import type { Project } from "@/types/project.type"
import "@/app/projects-carousel.css"

interface ProjectCardProps {
    project: Project
}

const ProjectCard = memo(({ project }: ProjectCardProps) => {
    return (
        <div
            className={cn(
                "relative flex-shrink-0 rounded-2xl overflow-hidden",
                "bg-zinc-900/90 backdrop-blur-sm border border-white/10",
                "transition-all duration-500",
                "w-[460px] h-[300px]"
            )}
            style={{
                transformStyle: "preserve-3d",
                contain: "paint layout",
            }}
        >
            {/* Imagen con overlay */}
            <div className="absolute inset-0">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="460px"
                    className="object-cover opacity-50"
                    loading="lazy"
                    quality={75}
                />
                {/* Gradiente overlay */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(to top, #1c171e 0%, rgba(28, 23, 30, 0.9) 50%, rgba(28, 23, 30, 0.6) 100%)",
                    }}
                />
            </div>

            {/* Contenido */}
            <div className="relative h-full flex flex-col justify-end p-6 z-10">
                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mb-3">
                    {project.technologies.slice(0, 3).map((tech) => (
                        <span
                            key={tech}
                            className="px-2.5 py-1 text-[10px] rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-foreground/90 font-sans uppercase tracking-wide"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Título */}
                <h3
                    className="font-title text-xl md:text-2xl mb-1.5 text-foreground leading-tight"
                    style={{ letterSpacing: "-0.04em" }}
                >
                    {project.title}
                </h3>

                {/* Descripción */}
                <p className="font-sans text-xs text-foreground/60 mb-3 line-clamp-2 leading-relaxed">
                    {project.description}
                </p>

                {/* Métricas */}
                {project.metrics && (
                    <div className="flex items-baseline gap-2">
                        <span className="font-title text-2xl text-brand-accent">
                            {project.metrics.value}
                        </span>
                        <span className="text-[10px] text-foreground/50 font-sans uppercase">
                            {project.metrics.label}
                        </span>
                    </div>
                )}
            </div>

            {/* Efecto de reflexión/glow debajo */}
            <div
                className="absolute -bottom-1 left-0 right-0 h-24 pointer-events-none opacity-60"
                style={{
                    background:
                        "linear-gradient(to top, rgba(103, 160, 193, 0.15), transparent)",
                    filter: "blur(20px)",
                }}
                aria-hidden="true"
            />
        </div>
    )
})
ProjectCard.displayName = "ProjectCard"

interface CarouselRowProps {
    projects: Project[]
    direction?: "left" | "right"
    rowIndex: number
}

const CarouselRow = memo(({ projects: rowProjects, direction = "left", rowIndex }: CarouselRowProps) => {
    // Duplicar proyectos para loop infinito seamless
    const duplicatedProjects = useMemo(
        () => [...rowProjects, ...rowProjects],
        [rowProjects]
    )

    return (
        <div
            className="relative w-full overflow-visible py-1"
            style={{
                // Rotación diagonal para la fila completa - más empinado
                transform:
                    direction === "left"
                        ? "rotateX(15deg) rotateZ(-1.5deg)"
                        : "rotateX(15deg) rotateZ(1.5deg)",
                transformStyle: "preserve-3d",
            }}
        >
            <div
                className="projects-carousel-track flex gap-6"
                style={{
                    willChange: "transform",
                }}
                data-direction={direction}
            >
                {duplicatedProjects.map((project, index) => (
                    <ProjectCard key={`${project.id}-${index}`} project={project} />
                ))}
            </div>
        </div>
    )
})
CarouselRow.displayName = "CarouselRow"

export function Projects() {
    const t = useTranslations("Projects")

    // Dividir proyectos en dos filas
    const { row1, row2 } = useMemo(() => {
        const midPoint = Math.ceil(projects.length / 2)
        return {
            row1: projects.slice(0, midPoint),
            row2: projects.slice(midPoint),
        }
    }, [])

    return (
        <section
            id="projects-section"
            className="relative overflow-hidden px-4 py-16 sm:py-20 md:py-24"
        >
            {/* Fondo oscuro */}
            <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: "#000000",
                }}
            />

            {/* Efecto de profundidad con gradiente radial */}
            <div
                aria-hidden
                className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                    background:
                        "radial-gradient(circle at 50% 50%, rgba(73, 104, 169, 0.15), transparent 70%)",
                }}
            />

            <div className="relative z-10 mx-auto w-full">
                {/* Header */}
                <div className="mb-12 text-center md:mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="font-title mb-4 text-3xl font-normal tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl"
                        style={{ letterSpacing: "-0.04em" }}
                    >
                        {t("title")}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="mx-auto max-w-2xl font-sans text-base font-light leading-relaxed text-foreground/70 sm:text-lg"
                    >
                        {t("subtitle")}
                    </motion.p>
                </div>

                {/* Contenedor 3D con perspectiva */}
                <div
                    className="relative overflow-hidden"
                    style={{
                        perspective: "1500px",
                        perspectiveOrigin: "center center",
                    }}
                >
                    {/* Primera fila - se mueve hacia la izquierda */}
                    <CarouselRow projects={row1} direction="left" rowIndex={1} />

                    {/* Segunda fila - también se mueve hacia la izquierda */}
                    <CarouselRow projects={row2} direction="left" rowIndex={2} />

                    {/* Gradientes laterales para fade effect */}
                    <div
                        className="absolute top-0 left-0 bottom-0 w-32 pointer-events-none z-20"
                        style={{
                            background: "linear-gradient(to right, #000000, transparent)",
                        }}
                        aria-hidden
                    />
                    <div
                        className="absolute top-0 right-0 bottom-0 w-32 pointer-events-none z-20"
                        style={{
                            background: "linear-gradient(to left, #000000, transparent)",
                        }}
                        aria-hidden
                    />
                </div>
            </div>

            {/* Transición de fondo negro a blanco */}
            <div
                aria-hidden
                className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none z-10"
                style={{
                    background: "linear-gradient(to bottom, transparent 0%, #000000 20%, #ffffff 100%)",
                }}
            />
        </section>
    )
}
