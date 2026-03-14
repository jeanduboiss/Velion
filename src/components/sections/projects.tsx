"use client"

import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import Image from "next/image"
import { projects } from "@/data/projects"

export function Projects() {
    const t = useTranslations("Projects")

    return (
        <section
            id="projects-section"
            className="relative overflow-hidden bg-transparent px-6 sm:px-8 md:px-12 pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-28"
        >
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-end justify-between mb-8 sm:mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-[1.1]"
                    >
                        <span className="text-zinc-600">{t("headingGray")} </span>
                        <span className="text-white">{t("headingWhite")}</span>
                        <br className="hidden sm:block" />
                        <span className="text-white"> {t("headingWhite2")}</span>
                    </motion.h2>

                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        whileHover={{ scale: 1.05 }}
                        className="hidden sm:flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-zinc-100 transition-all duration-300 flex-shrink-0"
                    >
                        <span>{t("seeAllProjects")}</span>
                        <span>→</span>
                    </motion.button>
                </div>

                {/* 3 Cards Grid */}
                <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
                    {projects.map((project, index) => {
                        const isCenter = index === 1

                        return (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: isCenter ? -20 : 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: index * 0.15 }}
                                className="group relative"
                            >
                                {/* Card */}
                                <div
                                    className={`relative rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden border border-white/10 cursor-pointer transition-transform duration-500 hover:scale-[1.02] ${
                                        isCenter ? "-translate-y-3 sm:-translate-y-5" : ""
                                    }`}
                                    style={{ backgroundColor: project.bgColor || "#0a0a0a" }}
                                >
                                    {/* Logo/Image area */}
                                    <div className="relative aspect-[3/4] flex items-center justify-center p-4 sm:p-8 lg:p-14">
                                        {project.logo ? (
                                            <Image
                                                src={project.logo}
                                                alt={project.title}
                                                width={200}
                                                height={200}
                                                className="object-contain max-h-[80px] sm:max-h-[140px] lg:max-h-[220px] w-auto"
                                            />
                                        ) : (
                                            <Image
                                                src={project.image}
                                                alt={project.title}
                                                fill
                                                className="object-cover"
                                            />
                                        )}
                                    </div>
                                </div>

                                {/* Label row below card */}
                                <div className="flex items-center justify-between mt-3 sm:mt-4 px-1">
                                    <span className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-[0.15em] font-medium">
                                        {project.category}
                                    </span>
                                    <div className="flex-1 mx-3 h-px bg-zinc-800" />
                                    <span className="text-[10px] sm:text-xs text-zinc-500 font-medium">
                                        {project.year}
                                    </span>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>

                {/* Mobile button */}
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="sm:hidden flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-medium mx-auto mt-8"
                >
                    <span>{t("seeAllProjects")}</span>
                    <span>→</span>
                </motion.button>
            </div>

            {/* Bottom fade */}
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
