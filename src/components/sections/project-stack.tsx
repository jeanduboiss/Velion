"use client"

import { useState, memo } from "react"
import { motion, type Transition } from "framer-motion"
import Image from "next/image"
import { useTranslations } from "next-intl"

/* ─────────────────────────── Data ─────────────────────────── */

type Segment = { text: string; bold?: boolean }

interface ProjectItem {
    id: string
    title: string
    category: string
    year: string
    logo: string
    logoBg: string
    logoSize: string
    overlayDark?: boolean  // true = panel negro con texto blanco
    segments: Segment[]
}

const PROJECTS: ProjectItem[] = [
    {
        id: "victoria-highlanders",
        title: "Victoria Highlanders",
        category: "Club Deportivo",
        year: "2024",
        logo: "/projects/victoria-logo.png",
        logoBg: "#0d0d0d",
        logoSize: "w-44",
        segments: [
            { text: "Construir" },
            { text: " una identidad digital completa para club deportivo escocés," },
            { text: " con resultados en tiempo real y comunidad de fans", bold: true },
            { text: " integrada." },
        ],
    },
    {
        id: "sweet-franny",
        title: "Sweet Franny",
        category: "E-commerce",
        year: "2024",
        logo: "/projects/sweetfranny-logo.webp",
        logoBg: "#fdf8f5",
        logoSize: "w-52",
        overlayDark: true,
        segments: [
            { text: "Diseñar" },
            { text: " una tienda online con catálogo interactivo y" },
            { text: " experiencia de compra optimizada para conversión", bold: true },
            { text: " en pastelería artesanal." },
        ],
    },
    {
        id: "jabg-portfolio",
        title: "JABG Portfolio",
        category: "Portfolio",
        year: "2023",
        logo: "/projects/jabg-logo.svg",
        logoBg: "#111111",
        logoSize: "w-32",
        segments: [
            { text: "Crear" },
            { text: " un portfolio personal con galería de proyectos y" },
            { text: " animaciones de alto impacto", bold: true },
            { text: " para fotógrafo y diseñador de autor." },
        ],
    },
]

/* ─────────────────────────── Card ─────────────────────────── */

const OVERLAY_TRANSITION: Transition = {
    duration: 1.05,
    ease: [0.4, 0, 0.2, 1], // lento al inicio, suave al final — sensación orgánica
}

const LABEL_TRANSITION: Transition = {
    duration: 0.5,
    ease: [0.16, 1, 0.3, 1],
    delay: 0.45,
}

const TEXT_TRANSITION: Transition = {
    duration: 0.55,
    ease: [0.16, 1, 0.3, 1],
    delay: 0.55,
}

const ProjectCard = memo(function ProjectCard({ project }: { project: ProjectItem }) {
    const [hovered, setHovered] = useState(false)

    return (
        <div className="flex flex-col gap-3 h-full">
            {/* Card — crece para llenar el espacio disponible */}
            <div
                className="relative overflow-hidden rounded-2xl cursor-pointer w-full flex-1 min-h-0"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {/* Image face */}
                {/* Fondo de marca + logo centrado */}
                <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ backgroundColor: project.logoBg }}
                >
                    <Image
                        src={project.logo}
                        alt={project.title}
                        width={280}
                        height={280}
                        className={`${project.logoSize} h-auto object-contain`}
                        style={{
                            transform: hovered ? "scale(1.04)" : "scale(1)",
                            transition: "transform 1.1s cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                    />
                </div>

                {/* Panel — reveal circular desde la base */}
                <motion.div
                    className="absolute inset-0 flex flex-col justify-between p-8"
                    style={{ backgroundColor: project.overlayDark ? "#0f0f0f" : "#f4f2ee" }}
                    initial={{ y: "100%", borderRadius: "50% 50% 0% 0% / 12% 12% 0% 0%" }}
                    animate={{
                        y: hovered ? "0%" : "100%",
                        borderRadius: hovered
                            ? "0% 0% 0% 0% / 0% 0% 0% 0%"
                            : "50% 50% 0% 0% / 12% 12% 0% 0%",
                    }}
                    transition={OVERLAY_TRANSITION}
                >
                    <motion.div
                        className="flex-1 flex items-center justify-center"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
                        transition={LABEL_TRANSITION}
                    >
                        <span
                            className="text-[0.7rem] font-medium tracking-[0.25em] uppercase text-center"
                            style={{
                                fontFamily: "var(--font-neue-haas)",
                                color: project.overlayDark ? "#666360" : "#9c9690",
                            }}
                        >
                            {project.title}
                        </span>
                    </motion.div>

                    <motion.div
                        className="pb-2"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 16 }}
                        transition={TEXT_TRANSITION}
                    >
                        <p
                            className="text-[1.1rem] leading-[1.65]"
                            style={{
                                fontFamily: "var(--font-neue-haas)",
                                color: project.overlayDark ? "#c8c4be" : "#2c2a27",
                            }}
                        >
                            {project.segments.map((seg, i) =>
                                seg.bold
                                    ? <strong key={i} style={{ color: project.overlayDark ? "#f5f3ef" : "#0c0a09", fontWeight: 600 }}>{seg.text}</strong>
                                    : <span key={i}>{seg.text}</span>
                            )}
                        </p>
                    </motion.div>
                </motion.div>
            </div>

            {/* Metadata row */}
            <div className="flex items-center gap-3 px-1">
                <span
                    className="text-[11px] text-white/40 tracking-[0.15em] uppercase whitespace-nowrap"
                    style={{ fontFamily: "var(--font-neue-haas)" }}
                >
                    {project.category}
                </span>
                <div className="flex-1 h-px bg-white/10" />
                <span
                    className="text-[11px] text-white/40 tabular-nums whitespace-nowrap"
                    style={{ fontFamily: "var(--font-neue-haas)" }}
                >
                    {project.year}
                </span>
            </div>
        </div>
    )
})

/* ─────────────────────────── Section ─────────────────────────── */

export function ProjectStack() {
    const t = useTranslations("Projects")

    return (
        <section id="projects-section" className="relative flex flex-col" style={{ minHeight: "100svh" }}>
            {/* Header */}
            <div className="max-w-[1600px] mx-auto w-full px-5 sm:px-8 lg:px-20 pt-16 sm:pt-20 pb-6 lg:pt-24 lg:pb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-3 mb-3">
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

            {/* Desktop: 3-column gallery */}
            <div className="hidden lg:flex flex-1 gap-2 px-5 lg:px-8 2xl:gap-3 2xl:px-12 min-h-[600px] 2xl:min-h-[750px]" style={{ maxHeight: "calc(100svh - 140px)" }}>
                {PROJECTS.map((project, i) => (
                    <motion.div
                        key={project.id}
                        className="flex-1 flex flex-col min-h-0"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <ProjectCard project={project} />
                    </motion.div>
                ))}
            </div>

            {/* Mobile: horizontal scroll */}
            <div className="lg:hidden flex gap-3 px-5 overflow-x-auto snap-x snap-mandatory scrollbar-none" style={{ height: "calc(100svh - 240px)" }}>
                {PROJECTS.map((project, i) => (
                    <motion.div
                        key={project.id}
                        className="flex-none w-[82vw] snap-start flex flex-col"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                    >
                        <ProjectCard project={project} />
                    </motion.div>
                ))}
            </div>

            {/* Botón Ver más */}
            <motion.div
                className="flex justify-center py-8 lg:py-10"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
            >
                <a
                    href="#"
                    className="group inline-flex items-center gap-3 border border-white/20 hover:border-white/50 text-white/70 hover:text-white rounded-full px-7 py-3 text-[13px] tracking-[0.12em] uppercase transition-all duration-300"
                    style={{ fontFamily: "var(--font-neue-haas)" }}
                >
                    {t("seeAllProjects")}
                    <span className="w-4 h-4 rounded-full bg-[#ff5500] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <path d="M1.5 6.5L6.5 1.5M6.5 1.5H2.5M6.5 1.5V5.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </span>
                </a>
            </motion.div>
        </section>
    )
}
