"use client"

import { useTranslations } from "next-intl"
import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Cpu, Layout, Smartphone } from "lucide-react"
import { projects } from "@/data/projects"

export function ProjectsSpotlight() {
  return (
    <section className="relative w-full bg-transparent z-10">
      {projects.map((project, index) => (
        <SpotlightCard key={project.id} project={project} index={index} />
      ))}
    </section>
  )
}

function SpotlightCard({ project, index }: { project: typeof projects[0], index: number }) {
  const t = useTranslations("ProjectsPage.grid")
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 })

  // Reveal effects
  const clipPath = useTransform(
    smoothProgress,
    [0.2, 0.5],
    ["inset(10% 10% 10% 10% round 40px)", "inset(0% 0% 0% 0% round 0px)"]
  )
  const imageScale = useTransform(smoothProgress, [0.2, 0.6], [1.2, 1])
  const opacity = useTransform(smoothProgress, [0.1, 0.3, 0.8, 0.9], [0, 1, 1, 0])
  const textY = useTransform(smoothProgress, [0.2, 0.5], [100, 0])
  const contentScale = useTransform(smoothProgress, [0.2, 0.5], [0.9, 1])

  const getIcon = (category: string) => {
    if (category.includes("E-COMMERCE")) return <Layout className="w-5 h-5" />
    if (category.includes("CLUB")) return <Cpu className="w-5 h-5" />
    return <Smartphone className="w-5 h-5" />
  }

  return (
    <div ref={containerRef} className="relative h-[150vh] w-full">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Full-screen Image Background with Mask Reveal */}
        <motion.div 
          style={{ clipPath, opacity }}
          className="absolute inset-0 z-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <motion.div style={{ scale: imageScale }} className="relative h-full w-full">
            <Image 
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </motion.div>
          {/* Bottom Gradient for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-20" />
        </motion.div>

        {/* Content Container */}
        <motion.div 
          style={{ y: textY, opacity, scale: contentScale }}
          className="relative z-30 max-w-7xl w-full mx-auto px-6 md:px-12 flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-primary/20 backdrop-blur-xl border border-primary/30 rounded-2xl text-primary">
              {getIcon(project.category)}
            </div>
            <div className="h-[1px] w-12 bg-zinc-700" />
            <span className="text-sm font-neue-haas font-bold tracking-[0.3em] text-zinc-400 uppercase">
              {project.category}
            </span>
          </div>

          <h2 className="text-5xl md:text-8xl lg:text-9xl font-cygrotesk font-bold text-white tracking-tighter mb-8 uppercase italic-accent">
            {project.title.split(' ')[0]} <span className="font-serif italic text-primary">{project.title.split(' ')[1] || ""}</span>
          </h2>

          <p className="max-w-2xl text-lg md:text-2xl text-zinc-300 font-poppins leading-relaxed mb-12">
            {project.description}
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {project.technologies.map((tech) => (
              <span key={tech} className="px-5 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl text-sm font-neue-haas text-zinc-300">
                {tech}
              </span>
            ))}
          </div>

          {project.link && (
            <Link 
              href={project.link}
              target="_blank"
              className="group relative px-10 py-5 bg-white text-black font-neue-haas font-bold rounded-full overflow-hidden transition-transform hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                {t("visit")} <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-orange-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
          )}
        </motion.div>

        {/* Floating Metrics */}
        <motion.div 
          style={{ opacity }}
          className="absolute bottom-12 right-12 z-30 hidden lg:flex flex-col items-end"
        >
          <span className="text-5xl font-cygrotesk font-bold text-white">{project.metrics?.value}</span>
          <span className="text-xs font-neue-haas tracking-widest text-primary uppercase">{project.metrics?.label}</span>
        </motion.div>

        <motion.div 
          style={{ opacity }}
          className="absolute bottom-12 left-12 z-30 hidden lg:flex flex-col items-start"
        >
          <span className="text-5xl font-cygrotesk font-bold text-white">0{index + 1}</span>
          <span className="text-xs font-neue-haas tracking-widest text-zinc-500 uppercase">PROYECTO DE 03</span>
        </motion.div>
      </div>
    </div>
  )
}
