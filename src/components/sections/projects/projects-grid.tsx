"use client"

import { useTranslations } from "next-intl"
import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/data/projects"

export function ProjectsGrid() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Smooth scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  return (
    <section ref={containerRef} className="relative w-full bg-transparent py-20 lg:py-32 z-10">
      <div className="max-w-[95vw] md:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32 md:space-y-64">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  const t = useTranslations("ProjectsPage.grid")
  const cardRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  })

  // 3D & Parallax Effects
  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 })
  
  // Scale down slightly as it scrolls away, scale up as it comes in
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.8, 1, 0.9])
  
  // Rotate slightly on X axis for a 3D perspective effect
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [15, 0, -5])
  
  // Parallax for the image inside the card
  const imageY = useTransform(smoothProgress, [0, 1], ["-15%", "15%"])
  
  // Fade in text from bottom
  const textY = useTransform(smoothProgress, [0, 0.4], [50, 0])
  const opacity = useTransform(smoothProgress, [0.1, 0.4], [0, 1])

  const isEven = index % 2 === 0

  return (
    <div ref={cardRef} className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center perspective-[2000px]">
      <motion.div 
        style={{ scale, rotateX }}
        className="relative w-full h-full rounded-[2vw] overflow-hidden border border-white/[0.06] group shadow-2xl"
      >
        {/* Background Base */}
        <div className="absolute inset-0 z-0 transition-colors duration-700" style={{ backgroundColor: project.bgColor }} />
        
        {/* Parallax Image */}
        <motion.div 
          style={{ y: imageY }}
          className="absolute inset-[-10%] z-0"
        >
          {/* Subtle gradient overlay to darken edges */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
          <Image 
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-center opacity-70 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 80vw"
            priority={index === 0}
          />
        </motion.div>

        {/* Content Overlay */}
        <div className={`absolute inset-0 z-20 p-8 md:p-16 flex flex-col justify-end ${isEven ? 'items-start text-left' : 'items-end text-right'}`}>
          <motion.div style={{ y: textY, opacity }} className={`max-w-2xl flex flex-col ${isEven ? 'items-start' : 'items-end'}`}>
            
            {/* Category / Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 text-xs font-neue-haas font-semibold tracking-wider text-primary bg-primary/10 border border-primary/20 rounded-full uppercase backdrop-blur-md">
                {project.category}
              </span>
              <span className="text-sm font-poppins text-white/50">{project.year}</span>
            </div>

            {/* Title */}
            <h3 className="text-4xl md:text-6xl lg:text-7xl font-cygrotesk font-bold text-white tracking-tight mb-4 group-hover:text-primary transition-colors duration-500">
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-lg md:text-xl text-zinc-300 font-poppins mb-8 drop-shadow-md">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className={`flex flex-wrap gap-2 mb-8 ${isEven ? 'justify-start' : 'justify-end'}`}>
              {project.technologies.slice(0, 4).map(tech => (
                <span key={tech} className="text-xs font-neue-haas text-zinc-400 bg-black/40 px-3 py-1.5 rounded-md border border-white/5 backdrop-blur-sm">
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA */}
            {project.link && (
              <Link 
                href={project.link} 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-neue-haas font-medium rounded-full hover:bg-primary hover:text-white transition-all duration-300 group/btn overflow-hidden relative"
              >
                <span className="relative z-10">{t("visit")}</span>
                <ArrowUpRight className="w-4 h-4 relative z-10 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff5500] to-[#ffaa33] translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300 z-0 rounded-full" />
              </Link>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
