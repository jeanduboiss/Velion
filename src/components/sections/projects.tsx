"use client"

import { memo } from "react"
import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { projects } from "@/data/projects"
import type { Project } from "@/types/project.type"

interface ProjectCardProps {
    project: Project
    index: number
}

const ProjectCard = memo(({ project, index }: ProjectCardProps) => {
    const isFeatured = project.type === "featured"

    // Patrón alternado para Bento Grid
    // Featured en posiciones pares: col-span-8, impares: col-span-8
    // Regular siempre: col-span-4
    const getColSpan = () => {
        if (!isFeatured) return "lg:col-span-4"

        // Alternar featured entre izquierda y derecha
        const featuredIndex = projects
            .filter((p) => p.type === "featured")
            .findIndex((p) => p.id === project.id)
        return "lg:col-span-8"
    }

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
            className={cn(
                "group relative overflow-hidden rounded-2xl",
                "bg-zinc-900 border border-white/10",
                "hover:border-white/20 transition-all duration-500",
                "cursor-pointer",
                isFeatured ? "h-[450px] md:h-[500px]" : "h-[400px]",
                getColSpan()
            )}
        >
            {/* Imagen con overlay */}
            <div className="absolute inset-0">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                    loading={index === 0 ? "eager" : "lazy"}
                />
                {/* Gradiente overlay para legibilidad */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(to top, #1c171e 0%, rgba(28, 23, 30, 0.8) 40%, rgba(28, 23, 30, 0.4) 70%, transparent 100%)",
                    }}
                />
            </div>

            {/* Contenido */}
            <div className="relative h-full flex flex-col justify-end p-6 md:p-8 z-10">
                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                        <span
                            key={tech}
                            className="px-3 py-1 text-xs rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-foreground/90 font-sans"
                        >
                            {tech}
                        </span>
                    ))}
                    {project.technologies.length > 4 && (
                        <span className="px-3 py-1 text-xs rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-foreground/90 font-sans">
                            +{project.technologies.length - 4}
                        </span>
                    )}
                </div>

                {/* Título y descripción */}
                <h3
                    className="font-title text-2xl md:text-3xl mb-2 text-foreground"
                    style={{ letterSpacing: "-0.04em" }}
                >
                    {project.title}
                </h3>
                <p className="font-sans text-sm md:text-base text-foreground/70 mb-4 line-clamp-2 leading-relaxed">
                    {project.description}
                </p>

                {/* Métricas */}
                {project.metrics && (
                    <div className="flex items-baseline gap-2 mt-auto">
                        <span className="font-title text-3xl md:text-4xl text-brand-accent">
                            {project.metrics.value}
                        </span>
                        <span className="text-sm text-foreground/60 font-sans">
                            {project.metrics.label}
                        </span>
                    </div>
                )}
            </div>

            {/* Efecto holográfico en hover */}
            <div
                className="absolute -bottom-20 -right-20 w-60 h-60 bg-brand-tech-deep/20 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                aria-hidden="true"
            />

            {/* Indicador de link si existe */}
            {project.link && (
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg
                        className="w-5 h-5 text-foreground"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                    </svg>
                </div>
            )}
        </motion.article>
    )
})
ProjectCard.displayName = "ProjectCard"

export function Projects() {
    const t = useTranslations("Projects")

    return (
        <section
            id="projects-section"
            className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24"
        >
            {/* Fondo oscuro con gradiente sutil */}
            <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: "#1c171e",
                }}
            />

            <div className="container relative z-10 mx-auto max-w-6xl">
                {/* Header */}
                <div className="mb-10 sm:mb-12 md:mb-16">
                    <motion.h2
                        layout={false}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "0px 0px 40px 0px" }}
                        transition={{ duration: 0.6 }}
                        className="font-title mb-3 text-2xl font-normal tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-6xl lg:mb-4"
                        style={{ letterSpacing: "-0.04em" }}
                    >
                        {t("title")}
                    </motion.h2>
                    <motion.p
                        layout={false}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "0px 0px 40px 0px" }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="max-w-2xl font-sans text-base font-light leading-relaxed text-foreground/70 sm:text-lg md:text-xl"
                    >
                        {t("subtitle")}
                    </motion.p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 gap-4 sm:gap-5 md:gap-6 lg:grid-cols-12">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    )
}
